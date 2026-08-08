"use client";

import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { aiPractice, education, profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function AboutBlock() {
    const { tr } = useLanguage();

    return (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionTitle index="01" title={tr(s.home.aboutTitle)} />

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <Reveal>
                    <p className="text-lg leading-relaxed text-dim sm:text-xl">{tr(profile.bio)}</p>

                    <p className="mt-6 flex items-center gap-2 font-mono text-[13px] text-faint">
                        <MapPin className="size-3.5 text-acid" />
                        {tr(profile.location)}
                    </p>

                    <div className="mt-10">
                        <p className="kicker mb-5 flex items-center gap-2">
                            <GraduationCap className="size-3.5" />
                            {tr(s.home.educationTitle)}
                        </p>
                        <ul className="space-y-5">
                            {education.map((item) => (
                                <li key={item.degree.en} className="border-l border-line pl-5">
                                    <p className="text-[15px] font-medium text-ink">
                                        {tr(item.degree)}
                                    </p>
                                    <p className="mt-1 text-sm text-dim">{tr(item.place)}</p>
                                    <p className="mt-1 font-mono text-[11px] text-faint">
                                        {tr(item.note)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <GlowCard className="h-full p-7">
                        <p className="kicker mb-4 flex items-center gap-2">
                            <Sparkles className="size-3.5" />
                            {tr(aiPractice.title)}
                        </p>
                        <p className="text-[15px] leading-[1.9] text-dim">{tr(aiPractice.body)}</p>

                        <p className="mt-6 border-t border-line pt-5 text-[13px] leading-relaxed text-faint">
                            {tr(aiPractice.footer)}
                        </p>
                    </GlowCard>
                </Reveal>
            </div>
        </section>
    );
}
