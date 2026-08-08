"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { profile, stats } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { TerminalWindow, TypedBlock, type Line } from "@/components/ui/Terminal";

const dim = "text-faint";
const key = "text-cyan";
const str = "text-acid-soft";
const cmd = "text-ink";

const LINES: Line[] = [
    [{ t: "❯ ", c: "text-acid" }, { t: "whoami", c: cmd }],
    [{ t: "pongsakon — mobile & web developer", c: dim }],
    [{ t: "" }],
    [{ t: "❯ ", c: "text-acid" }, { t: "cat stack.json", c: cmd }],
    [{ t: "{", c: dim }],
    [
        { t: '  "mobile"', c: key },
        { t: ": [", c: dim },
        { t: '"Flutter"', c: str },
        { t: ", ", c: dim },
        { t: '"Dart"', c: str },
        { t: "],", c: dim },
    ],
    [
        { t: '  "web"', c: key },
        { t: ":    [", c: dim },
        { t: '"Next.js"', c: str },
        { t: ", ", c: dim },
        { t: '"React"', c: str },
        { t: ", ", c: dim },
        { t: '"TypeScript"', c: str },
        { t: "],", c: dim },
    ],
    [
        { t: '  "data"', c: key },
        { t: ":   [", c: dim },
        { t: '"Supabase"', c: str },
        { t: ", ", c: dim },
        { t: '"Firebase"', c: str },
        { t: "]", c: dim },
    ],
    [{ t: "}", c: dim }],
    [{ t: "" }],
    [{ t: "❯ ", c: "text-acid" }, { t: "./ship --status", c: cmd }],
    [
        { t: "✔ ", c: "text-acid" },
        { t: "4 systems in production", c: dim },
    ],
];

export function Hero() {
    const { tr } = useLanguage();
    const reduce = useReducedMotion();

    const rise = (delay: number) =>
        reduce
            ? {}
            : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
              };

    return (
        <section className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-16 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                {/* ------------------------------------------------------- copy */}
                <div>
                    <motion.p
                        {...rise(0)}
                        className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-acid/25 bg-acid/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid"
                    >
                        <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
                        {tr(s.home.eyebrow)}
                    </motion.p>

                    <motion.h1
                        {...rise(0.08)}
                        className="text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-tighter"
                    >
                        <span className="block text-ink">{tr(profile.firstName)}</span>
                        <span className="block bg-gradient-to-r from-acid via-acid-soft to-cyan bg-clip-text text-transparent">
                            {tr(profile.lastName)}
                        </span>
                    </motion.h1>

                    <motion.p
                        {...rise(0.14)}
                        className="mt-5 font-mono text-sm text-dim sm:text-base"
                    >
                        <span className="text-acid">&gt;</span> {tr(profile.role)}
                    </motion.p>

                    <motion.p
                        {...rise(0.2)}
                        className="mt-6 max-w-xl text-[15px] leading-relaxed text-dim"
                    >
                        {tr(profile.tagline)}
                    </motion.p>

                    <motion.div {...rise(0.26)} className="mt-9 flex flex-wrap gap-3">
                        <Link href="/projects" className="btn btn-primary group">
                            {tr(s.common.viewProjects)}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a
                            href={profile.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost"
                        >
                            <Download className="size-4" />
                            {tr(s.common.downloadCV)}
                        </a>
                    </motion.div>

                    <motion.dl
                        {...rise(0.34)}
                        className="mt-14 grid max-w-lg grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 sm:grid-cols-4"
                    >
                        {stats.map((stat) => (
                            <div key={stat.label.en}>
                                <dt className="sr-only">{tr(stat.label)}</dt>
                                <dd className="font-mono text-xl font-bold text-acid sm:text-2xl">
                                    {stat.value}
                                </dd>
                                <p className="mt-1 text-[11px] leading-tight text-faint">
                                    {tr(stat.label)}
                                </p>
                            </div>
                        ))}
                    </motion.dl>
                </div>

                {/* --------------------------------------------------- terminal */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, scale: 0.97, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                >
                    <div className="absolute -inset-6 -z-10 rounded-3xl bg-acid/[0.06] blur-3xl" />
                    <TerminalWindow title={`${profile.handle} — bash`}>
                        <TypedBlock lines={LINES} />
                    </TerminalWindow>
                </motion.div>
            </div>
        </section>
    );
}
