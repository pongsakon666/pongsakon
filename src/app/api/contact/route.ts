import { NextResponse } from "next/server";
import { profile } from "@/data/content";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMIT = 3; // messages
const WINDOW_MS = 10 * 60 * 1000; // per 10 minutes

/**
 * Best-effort in-process rate limit. On serverless this resets whenever the
 * instance recycles — it is a speed bump for scripts, not a security boundary.
 * Move to Upstash/Redis if this ever needs to be authoritative.
 */
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);

    // opportunistic cleanup so the map can't grow unbounded
    if (hits.size > 500) {
        for (const [key, times] of hits) {
            if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
        }
    }
    return recent.length > LIMIT;
}

const clean = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
    const ip =
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        "unknown";

    if (rateLimited(ip)) {
        return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "invalid_json" }, { status: 400 });
    }

    // Honeypot: humans never fill a field they cannot see.
    // The time trap catches scripts that post the instant the page loads.
    const trapped =
        clean(body.company, 200).length > 0 ||
        (typeof body.elapsed === "number" && body.elapsed < 1500);
    if (trapped) {
        // Answer 200 so the bot has nothing to learn from the response.
        return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const subject = clean(body.subject, 200);
    const message = clean(body.message, 5000);

    const invalid =
        !name || !subject || message.length < 12 || !email || !EMAIL_RE.test(email);
    if (invalid) {
        return NextResponse.json({ error: "invalid_input" }, { status: 422 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL ?? profile.email;

    // No key configured (local dev / preview) — log it and succeed so the UI is testable.
    if (!apiKey) {
        console.info("[contact] no RESEND_API_KEY set — message not delivered", {
            name,
            email,
            subject,
        });
        return NextResponse.json({ ok: true, delivered: false }, { status: 200 });
    }

    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
                to: [to],
                reply_to: email,
                subject: `[portfolio] ${subject}`,
                text: [
                    `From: ${name} <${email}>`,
                    `IP:   ${ip}`,
                    "",
                    message,
                ].join("\n"),
            }),
        });

        if (!res.ok) {
            console.error("[contact] resend rejected the message", res.status, await res.text());
            return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
        }

        return NextResponse.json({ ok: true, delivered: true }, { status: 200 });
    } catch (error) {
        console.error("[contact] delivery threw", error);
        return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
}
