"use client";

import type { Loc } from "@/data/content";
import { useLanguage } from "@/lib/language-context";
import { ScrambleText } from "./ScrambleText";
import { Reveal } from "./Reveal";

export function PageHeader({ path, title, lead }: { path: string; title: Loc; lead: Loc }) {
    const { tr } = useLanguage();

    return (
        <header className="mb-14 sm:mb-20">
            <Reveal>
                <p className="path mb-5">
                    <span className="text-acid">❯</span> cd <b>{path}</b>
                </p>
            </Reveal>

            <Reveal delay={0.05}>
                <ScrambleText
                    as="h1"
                    text={tr(title)}
                    className="text-4xl font-bold tracking-tighter sm:text-6xl"
                />
            </Reveal>

            <Reveal delay={0.1}>
                <div className="relative mt-6 mb-7 h-px w-full max-w-md overflow-hidden bg-line shimmer" />
                <p className="max-w-2xl text-[15px] leading-relaxed text-dim sm:text-base">
                    {tr(lead)}
                </p>
            </Reveal>
        </header>
    );
}
