"use client";

import { ExternalLink } from "lucide-react";
import { experience } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn } from "@/lib/utils";

export function Timeline() {
    const { tr, trList } = useLanguage();

    return (
        <ol className="relative">
            {/* the rail */}
            <span
                aria-hidden
                className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-acid/60 via-line to-transparent lg:left-1/2"
            />

            {experience.map((item, i) => {
                const left = i % 2 === 0;
                return (
                    <li
                        key={item.id}
                        className={cn(
                            "relative pb-12 pl-8 last:pb-0 lg:w-1/2 lg:pl-0",
                            left ? "lg:pr-12 lg:text-right" : "lg:ml-auto lg:pl-12",
                        )}
                    >
                        {/* node */}
                        <span
                            aria-hidden
                            className={cn(
                                "absolute top-2 size-3.5 rounded-full border-2 border-bg bg-acid",
                                "left-0 lg:left-auto",
                                left ? "lg:-right-[7px]" : "lg:-left-[7px]",
                            )}
                        />

                        <Reveal delay={0.04}>
                            <p
                                className={cn(
                                    "mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-acid",
                                    left && "lg:justify-end",
                                )}
                            >
                                {tr(item.period)} · {tr(item.kind)}
                            </p>

                            <GlowCard className="p-6 text-left sm:p-7">
                                <h2 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                                    {tr(item.role)}
                                </h2>
                                <p className="mt-1 font-mono text-[13px] text-acid">
                                    {tr(item.company)}
                                </p>

                                <p className="mt-4 text-sm leading-relaxed text-dim">
                                    {tr(item.summary)}
                                </p>

                                <div className="mt-6 space-y-5">
                                    {item.sections.map((section) => (
                                        <div key={section.title.en}>
                                            <p className="kicker mb-2.5">{tr(section.title)}</p>
                                            <ul className="space-y-2 border-l border-line pl-4">
                                                {trList(section.items).map((line) => (
                                                    <li
                                                        key={line}
                                                        className="flex gap-2.5 text-[13px] leading-relaxed text-dim"
                                                    >
                                                        <span className="mt-[7px] size-1 shrink-0 rounded-full bg-acid/50" />
                                                        {line}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 border-t border-line pt-5">
                                    <p className="kicker mb-3">{tr(s.experience.stack)}</p>
                                    <ul className="flex flex-wrap gap-1.5">
                                        {item.stack.map((tech) => (
                                            <li key={tech} className="tag">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {item.link && (
                                    <a
                                        href={item.link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-flex items-center gap-2 font-mono text-[12px] text-acid transition-opacity hover:opacity-75"
                                    >
                                        {tr(
                                            item.link.kind === "playstore"
                                                ? s.common.openPlayStore
                                                : s.common.openSite,
                                        )}
                                        <ExternalLink className="size-3.5" />
                                    </a>
                                )}
                            </GlowCard>
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}
