"use client";

import { useEffect, useRef, useState } from "react";
import { AtSign, Check, Copy, Github, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { toast } from "@/lib/bus";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactView() {
    const { tr } = useLanguage();
    const [status, setStatus] = useState<Status>("idle");
    const [errors, setErrors] = useState<Errors>({});
    const [log, setLog] = useState<string[]>([]);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const mountedAt = useRef(Date.now());

    useEffect(() => {
        mountedAt.current = Date.now();
    }, []);

    const push = (line: string) => setLog((prev) => [...prev.slice(-6), line]);

    const validate = (data: Record<string, string>): Errors => {
        const next: Errors = {};
        if (!data.name?.trim()) next.name = tr(s.contact.required);
        if (!data.email?.trim()) next.email = tr(s.contact.required);
        else if (!EMAIL_RE.test(data.email)) next.email = tr(s.contact.invalidEmail);
        if (!data.subject?.trim()) next.subject = tr(s.contact.required);
        if (!data.message?.trim()) next.message = tr(s.contact.required);
        else if (data.message.trim().length < 12) next.message = tr(s.contact.tooShort);
        return next;
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

        const found = validate(data);
        setErrors(found);
        if (Object.keys(found).length > 0) {
            setErrorMsg(tr(s.contact.errorValidation));
            push("✖ validation failed");
            return;
        }

        setErrorMsg(null);
        setStatus("sending");
        setLog([]);
        push("❯ POST /api/contact");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...data,
                    elapsed: Date.now() - mountedAt.current,
                }),
            });

            if (res.status === 429) {
                setStatus("error");
                setErrorMsg(tr(s.contact.errorRate));
                push("✖ 429 too many requests");
                return;
            }
            if (!res.ok) throw new Error(String(res.status));

            push("✔ 200 OK — message queued");
            setStatus("sent");
            form.reset();
        } catch {
            setStatus("error");
            setErrorMsg(tr(s.contact.errorGeneric));
            push("✖ request failed");
        }
    };

    const copyEmail = () => {
        navigator.clipboard
            ?.writeText(profile.email)
            .then(() => toast(`${tr(s.common.copied)} — ${profile.email}`))
            .catch(() => toast(profile.email));
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* ------------------------------------------------------------ form */}
            <Reveal>
                <GlowCard className="p-6 sm:p-8">
                    {status === "sent" ? (
                        <div className="py-12 text-center">
                            <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-acid/40 bg-acid/10">
                                <Check className="size-6 text-acid" />
                            </div>
                            <h2 className="text-xl font-bold">{tr(s.contact.successTitle)}</h2>
                            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-dim">
                                {tr(s.contact.successBody)}
                            </p>
                            <button
                                onClick={() => {
                                    setStatus("idle");
                                    setLog([]);
                                }}
                                className="btn btn-ghost mt-8"
                            >
                                {tr(s.contact.sendAnother)}
                            </button>
                        </div>
                    ) : (
                        <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
                            {/* bot trap — invisible to humans, irresistible to scripts */}
                            <div className="absolute left-[-9999px] top-0" aria-hidden>
                                <label>
                                    Company
                                    <input name="company" tabIndex={-1} autoComplete="off" />
                                </label>
                            </div>

                            <Field
                                icon={<User className="size-3.5" />}
                                name="name"
                                label={tr(s.contact.name)}
                                placeholder={tr(s.contact.namePlaceholder)}
                                error={errors.name}
                            />
                            <Field
                                icon={<AtSign className="size-3.5" />}
                                name="email"
                                type="email"
                                label={tr(s.contact.email)}
                                placeholder={tr(s.contact.emailPlaceholder)}
                                error={errors.email}
                            />
                            <Field
                                icon={<Mail className="size-3.5" />}
                                name="subject"
                                label={tr(s.contact.subject)}
                                placeholder={tr(s.contact.subjectPlaceholder)}
                                error={errors.subject}
                            />
                            <Field
                                icon={<Send className="size-3.5" />}
                                name="message"
                                textarea
                                label={tr(s.contact.message)}
                                placeholder={tr(s.contact.messagePlaceholder)}
                                error={errors.message}
                            />

                            {errorMsg && (
                                <p role="alert" className="font-mono text-[12px] text-magenta">
                                    ✖ {errorMsg}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="btn btn-primary w-full justify-center disabled:opacity-60"
                            >
                                {status === "sending" ? (
                                    <>
                                        {tr(s.contact.sending)}
                                        <span className="inline-block h-3 w-[7px] bg-void animate-blink" />
                                    </>
                                ) : (
                                    <>
                                        <Send className="size-4" />
                                        {tr(s.contact.send)}
                                    </>
                                )}
                            </button>

                            {/* live console */}
                            <div className="rounded-md border border-line bg-void/60 px-4 py-3 font-mono text-[11px] leading-relaxed">
                                {log.length === 0 ? (
                                    <p className="text-faint">{tr(s.contact.idle)}</p>
                                ) : (
                                    log.map((line, i) => (
                                        <p
                                            key={i}
                                            className={
                                                line.startsWith("✖")
                                                    ? "text-magenta"
                                                    : line.startsWith("✔")
                                                      ? "text-acid"
                                                      : "text-dim"
                                            }
                                        >
                                            {line}
                                        </p>
                                    ))
                                )}
                            </div>
                        </form>
                    )}
                </GlowCard>
            </Reveal>

            {/* --------------------------------------------------------- direct */}
            <Reveal delay={0.08}>
                <div className="space-y-6">
                    <GlowCard className="p-6">
                        <p className="kicker mb-5">{tr(s.contact.directTitle)}</p>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-center gap-3">
                                <Mail className="size-4 shrink-0 text-acid" />
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="min-w-0 flex-1 truncate font-mono text-[13px] text-dim transition-colors hover:text-ink"
                                >
                                    {profile.email}
                                </a>
                                <button
                                    onClick={copyEmail}
                                    aria-label={tr(s.common.copy)}
                                    className="shrink-0 rounded p-1 text-faint transition-colors hover:text-acid"
                                >
                                    <Copy className="size-3.5" />
                                </button>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="size-4 shrink-0 text-acid" />
                                <a
                                    href={`tel:${profile.phoneHref}`}
                                    className="font-mono text-[13px] text-dim transition-colors hover:text-ink"
                                >
                                    {profile.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin className="size-4 shrink-0 text-acid" />
                                <span className="text-[13px] text-dim">{tr(profile.location)}</span>
                            </li>
                        </ul>
                    </GlowCard>

                    <GlowCard className="p-6">
                        <p className="kicker mb-5">{tr(s.contact.socialTitle)}</p>
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 font-mono text-[13px] text-dim transition-colors hover:text-acid"
                        >
                            <Github className="size-4 shrink-0" />
                            github.com/pongsakon666
                        </a>
                    </GlowCard>

                    <GlowCard className="p-6">
                        <p className="kicker mb-4">{tr(s.contact.availabilityTitle)}</p>
                        <p className="flex items-center gap-2.5 text-sm text-dim">
                            <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
                            {tr(profile.availability)}
                        </p>
                    </GlowCard>
                </div>
            </Reveal>
        </div>
    );
}

/* ------------------------------------------------------------------- field */

function Field({
    name,
    label,
    placeholder,
    error,
    icon,
    type = "text",
    textarea = false,
}: {
    name: Field;
    label: string;
    placeholder: string;
    error?: string;
    icon: React.ReactNode;
    type?: string;
    textarea?: boolean;
}) {
    const id = `field-${name}`;
    const base = cn(
        "w-full rounded-md border bg-void/50 px-3.5 py-3 font-mono text-[13px] text-ink outline-none transition-colors",
        "placeholder:text-faint focus:border-acid",
        error ? "border-magenta/60" : "border-line",
    );

    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint"
            >
                <span className="text-acid">{icon}</span>
                {label}
            </label>

            {textarea ? (
                <textarea
                    id={id}
                    name={name}
                    rows={5}
                    placeholder={placeholder}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={cn(base, "resize-none")}
                />
            ) : (
                <input
                    id={id}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={base}
                />
            )}

            {error && (
                <p id={`${id}-error`} className="mt-1.5 font-mono text-[11px] text-magenta">
                    {error}
                </p>
            )}
        </div>
    );
}
