"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}#$%&*+=-_";

type Props = {
    text: string;
    className?: string;
    /** ms per reveal step */
    speed?: number;
    as?: "span" | "h1" | "h2" | "h3";
};

/**
 * Decrypt-on-reveal text. The real string is rendered on the server and on the
 * first client paint, so it is always readable and always crawlable — the
 * scramble only runs afterwards, and not at all under reduced motion.
 */
export function ScrambleText({ text, className, speed = 28, as: Tag = "span" }: Props) {
    // `null` means "show the real string" — so the readable text is the default
    // state at every point, including the server render.
    const [override, setOverride] = useState<string | null>(null);
    const display = override ?? text;
    const ref = useRef<HTMLElement>(null);
    const played = useRef(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const node = ref.current;
        if (!node) return;

        let frame = 0;
        let timer: ReturnType<typeof setInterval> | undefined;

        const run = () => {
            if (played.current) return;
            played.current = true;
            timer = setInterval(() => {
                frame += 1;
                const revealed = Math.floor(frame / 2);
                if (revealed >= text.length) {
                    setOverride(null);
                    if (timer) clearInterval(timer);
                    return;
                }
                setOverride(
                    text
                        .split("")
                        .map((char, i) => {
                            if (i < revealed || char === " ") return char;
                            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                        })
                        .join(""),
                );
            }, speed);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    run();
                    observer.disconnect();
                }
            },
            { threshold: 0.3 },
        );
        observer.observe(node);

        return () => {
            observer.disconnect();
            if (timer) clearInterval(timer);
        };
    }, [text, speed]);

    return (
        <Tag ref={ref as never} className={className}>
            {display}
        </Tag>
    );
}
