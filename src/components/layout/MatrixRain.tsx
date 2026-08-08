"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EVENTS, isTypingTarget, toast } from "@/lib/bus";

const KONAMI = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
    "b", "a",
];

const GLYPHS = "アカサタナハマヤラワабвг0123456789<>{}[]/\\$#*+=";

/**
 * Easter egg: the Konami code (or the command palette) drops a matrix rain over
 * the page. Opt-in only, dismissible with Escape, and skipped entirely when the
 * user has asked for reduced motion.
 */
export function MatrixRain() {
    const [on, setOn] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const progress = useRef(0);

    const enable = useCallback(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            toast("matrix mode skipped — reduced motion is on");
            return;
        }
        setOn((v) => !v);
    }, []);

    /* --- konami + palette trigger ---------------------------------------- */
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOn(false);
                return;
            }
            if (isTypingTarget(e.target)) return;

            const expected = KONAMI[progress.current];
            if (e.key === expected || e.key.toLowerCase() === expected) {
                progress.current += 1;
                if (progress.current === KONAMI.length) {
                    progress.current = 0;
                    enable();
                }
            } else {
                progress.current = e.key === KONAMI[0] ? 1 : 0;
            }
        };

        window.addEventListener("keydown", onKey);
        window.addEventListener(EVENTS.toggleMatrix, enable);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener(EVENTS.toggleMatrix, enable);
        };
    }, [enable]);

    /* --- the rain --------------------------------------------------------- */
    useEffect(() => {
        if (!on) return;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let width = 0;
        let height = 0;
        let columns = 0;
        let drops: number[] = [];
        const fontSize = 15;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            columns = Math.ceil(width / fontSize);
            drops = Array.from({ length: columns }, () => Math.random() * -60);
        };
        resize();
        window.addEventListener("resize", resize);

        let raf = 0;
        let last = 0;

        const frame = (now: number) => {
            raf = requestAnimationFrame(frame);
            if (now - last < 45) return; // ~22fps, deliberately filmic
            last = now;

            ctx.fillStyle = "rgba(4, 7, 13, 0.09)";
            ctx.fillRect(0, 0, width, height);
            ctx.font = `${fontSize}px ui-monospace, monospace`;

            for (let i = 0; i < columns; i++) {
                const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;

                ctx.fillStyle = Math.random() > 0.985 ? "#e8f0fa" : "#2de59b";
                ctx.fillText(char, x, y);

                if (y > height && Math.random() > 0.975) drops[i] = 0;
                drops[i] += 1;
            }
        };
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, [on]);

    if (!on) return null;

    return (
        <>
            <canvas
                ref={canvasRef}
                aria-hidden
                className="pointer-events-none fixed inset-0 z-[90] opacity-45 mix-blend-screen"
            />
            <button
                onClick={() => setOn(false)}
                className="fixed bottom-16 left-1/2 z-[91] -translate-x-1/2 rounded-full border border-acid/40 bg-void/90 px-4 py-1.5 font-mono text-[11px] text-acid backdrop-blur"
            >
                matrix mode — press ESC to exit
            </button>
        </>
    );
}
