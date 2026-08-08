"use client";

import { aiPractice, skillGroups, toolbelt, type SkillLevel } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn } from "@/lib/utils";

const LEVEL_DOTS: Record<SkillLevel, number> = { core: 3, strong: 2, working: 1 };

function LevelDots({ level }: { level: SkillLevel }) {
    const filled = LEVEL_DOTS[level];
    return (
        <span className="flex shrink-0 gap-[3px]" aria-hidden>
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className={cn("size-1.5 rounded-full", i < filled ? "bg-acid" : "bg-line-strong")}
                />
            ))}
        </span>
    );
}

export function SkillsView() {
    const { tr, trList } = useLanguage();

    return (
        <>
            <Reveal>
                <div className="panel mb-12 flex flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4">
                    <span className="kicker">{tr(s.skills.legend)}</span>
                    {(["core", "strong", "working"] as const).map((level) => (
                        <span
                            key={level}
                            className="flex items-center gap-2.5 font-mono text-[12px] text-dim"
                        >
                            <LevelDots level={level} />
                            {tr(s.skills.levels[level])}
                        </span>
                    ))}
                </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-2">
                {skillGroups.map((group, i) => (
                    <Reveal key={group.id} delay={i * 0.05}>
                        <GlowCard className="h-full p-6 sm:p-7">
                            <div className="mb-6 flex items-baseline gap-3">
                                <span className="font-mono text-[11px] text-acid">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h2 className="text-lg font-bold tracking-tight">
                                    {tr(group.title)}
                                </h2>
                            </div>

                            <ul className="space-y-px">
                                {group.skills.map((skill) => (
                                    <li
                                        key={skill.name}
                                        className="flex items-center gap-3 rounded px-2 py-2 transition-colors hover:bg-white/[0.025]"
                                    >
                                        <LevelDots level={skill.level} />
                                        <span className="font-mono text-[13px] text-ink">
                                            {skill.name}
                                        </span>
                                        <span className="ml-auto text-right font-mono text-[10px] text-faint">
                                            {tr(s.skills.levels[skill.level])}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </GlowCard>
                    </Reveal>
                ))}
            </div>

            {/* AI-augmented developer */}
            <Reveal>
                <GlowCard className="mt-6 p-6 sm:p-8">
                    <div className="mb-5 flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-acid">
                            {String(skillGroups.length + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-lg font-bold tracking-tight">{tr(aiPractice.title)}</h2>
                    </div>

                    <p className="max-w-3xl text-[15px] leading-[1.9] text-dim">
                        {tr(aiPractice.body)}
                    </p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                        {trList(aiPractice.items).map((item) => (
                            <li key={item} className="flex gap-3 text-sm text-dim">
                                <span className="mt-[9px] size-1 shrink-0 rounded-full bg-acid" />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <p className="mt-7 border-t border-line pt-5 text-[13px] leading-relaxed text-faint">
                        {tr(aiPractice.footer)}
                    </p>
                </GlowCard>
            </Reveal>

            {/* tools */}
            <Reveal>
                <div className="mt-16">
                    <div className="mb-8 flex items-baseline gap-4">
                        <h2 className="font-mono text-sm uppercase tracking-[0.16em] text-ink">
                            {tr(s.skills.toolbelt)}
                        </h2>
                        <span className="h-px flex-1 bg-line" />
                    </div>

                    <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                        {toolbelt.map((group) => (
                            <div key={group.title.en}>
                                <p className="kicker mb-3">{tr(group.title)}</p>
                                <ul className="flex flex-wrap gap-1.5">
                                    {group.items.map((item) => (
                                        <li key={item} className="tag">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </Reveal>
        </>
    );
}
