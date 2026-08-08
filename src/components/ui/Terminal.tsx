"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Seg = { t: string; c?: string };
export type Line = Seg[];

/* ------------------------------------------------------------------ chrome */

export function TerminalWindow({
    title = "~/pongsakon — zsh",
    children,
    className,
}: {
    title?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "panel overflow-hidden shadow-2xl shadow-black/50",
                "ring-1 ring-inset ring-white/[0.03]",
                className,
            )}
        >
            <div className="flex items-center gap-2 border-b border-line bg-surface-2/70 px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate font-mono text-[11px] text-faint">{title}</span>
            </div>
            <div className="p-4 sm:p-5">{children}</div>
        </div>
    );
}

/* ------------------------------------------------------------------ typing */

/**
 * Reveal the first `count` characters of the token stream.
 * Pure and top-level so nothing is mutated across a render.
 */
function sliceLines(lines: Line[], count: number) {
    let budget = count;
    const rendered = lines.map((line, li) => {
        const segs: Seg[] = [];
        for (const seg of line) {
            if (budget <= 0) break;
            if (seg.t.length <= budget) {
                segs.push(seg);
                budget -= seg.t.length;
            } else {
                segs.push({ ...seg, t: seg.t.slice(0, budget) });
                budget = 0;
            }
        }
        const visible = segs.length > 0 || budget > 0;
        if (budget > 0) budget -= 1; // consume the line break
        return { li, segs, visible };
    });

    const lastVisible = rendered.reduce((acc, r) => (r.segs.length ? r.li : acc), 0);
    return { rendered, lastVisible };
}

export function TypedBlock({
    lines,
    speed = 14,
    startDelay = 250,
    className,
}: {
    lines: Line[];
    speed?: number;
    startDelay?: number;
    className?: string;
}) {
    const total = useMemo(
        () => lines.reduce((sum, line) => sum + line.reduce((n, seg) => n + seg.t.length, 0) + 1, 0),
        [lines],
    );

    const reduce = useReducedMotion();
    const [typedCount, setTypedCount] = useState(0);

    // Under reduced motion the block is simply complete from the first paint.
    const count = reduce ? total : typedCount;
    const done = count >= total;
    const raf = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (reduce) return;

        let cancelled = false;
        let typed = 0;
        let last = 0;
        let started = 0;

        const step = (now: number) => {
            if (cancelled) return;
            if (!started) started = now;
            if (now - started < startDelay) {
                raf.current = requestAnimationFrame(step);
                return;
            }
            if (now - last >= speed) {
                last = now;
                // newlines and whitespace bursts type faster than glyphs
                typed = Math.min(total, typed + 1);
                setTypedCount(typed);
            }
            if (typed >= total) return;
            raf.current = requestAnimationFrame(step);
        };

        raf.current = requestAnimationFrame(step);
        return () => {
            cancelled = true;
            if (raf.current) cancelAnimationFrame(raf.current);
        };
    }, [total, speed, startDelay, reduce]);

    const { rendered, lastVisible } = sliceLines(lines, count);

    return (
        <pre
            className={cn(
                "overflow-x-auto font-mono text-[12px] leading-[1.9] sm:text-[13px]",
                className,
            )}
            aria-label={lines.map((l) => l.map((s) => s.t).join("")).join("\n")}
        >
            <code>
                {rendered.map(({ li, segs, visible }) =>
                    visible ? (
                        <span key={li} className="block min-h-[1.9em]">
                            {segs.map((seg, si) => (
                                <span key={si} className={seg.c}>
                                    {seg.t}
                                </span>
                            ))}
                            {!done && li === lastVisible && (
                                <span className="ml-px inline-block h-[1.1em] w-[7px] translate-y-[2px] bg-acid animate-blink" />
                            )}
                        </span>
                    ) : (
                        <span key={li} className="block min-h-[1.9em]" />
                    ),
                )}
                {done && (
                    <span className="block min-h-[1.9em]">
                        <span className="text-acid">❯ </span>
                        <span className="ml-px inline-block h-[1.1em] w-[7px] translate-y-[2px] bg-acid animate-blink" />
                    </span>
                )}
            </code>
        </pre>
    );
}
