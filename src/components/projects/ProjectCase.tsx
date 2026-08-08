"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { experienceById, projects, type Project } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";

export function ProjectCase({ project }: { project: Project }) {
    const { tr, trList } = useLanguage();

    const index = projects.findIndex((p) => p.slug === project.slug);
    const next = projects[(index + 1) % projects.length];
    const role = experienceById(project.experienceId);

    return (
        <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
            <Reveal>
                <Link
                    href="/projects"
                    className="mb-8 inline-flex items-center gap-2 font-mono text-[12px] text-faint transition-colors hover:text-acid"
                >
                    <ArrowLeft className="size-3.5" />
                    {tr(s.projects.title)}
                </Link>

                <p className="path mb-5">
                    <span className="text-acid">❯</span> cat <b>projects/{project.slug}</b>
                </p>

                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">{project.name}</h1>
                <p className="mt-3 text-lg text-dim">{tr(project.title)}</p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.demo && (
                        <a
                            href={project.demo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            <ExternalLink className="size-4" />
                            {tr(
                                project.demo.kind === "playstore"
                                    ? s.common.openPlayStore
                                    : s.common.openSite,
                            )}
                        </a>
                    )}
                    {role && (
                        <span className="tag">
                            {tr(role.kind)} · {tr(role.period)}
                        </span>
                    )}
                </div>
            </Reveal>

            {project.image && (
                <Reveal delay={0.06}>
                    <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-surface-2">
                        <Image
                            src={project.image}
                            alt={`${project.name} screenshot`}
                            fill
                            priority
                            sizes="(min-width: 896px) 896px, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                </Reveal>
            )}

            <div className="mt-16 space-y-14">
                <Reveal>
                    <Section title={tr(s.projects.overview)}>
                        <p className="text-[15px] leading-[1.9] text-dim">{tr(project.summary)}</p>
                    </Section>
                </Reveal>

                {role && (
                    <Reveal>
                        <Section title={tr(s.projects.role)}>
                            <p className="font-mono text-sm text-acid">{tr(role.role)}</p>
                            <p className="mt-2 text-[15px] leading-[1.9] text-dim">
                                {tr(role.company)}
                            </p>
                        </Section>
                    </Reveal>
                )}

                {role && (
                    <Reveal>
                        <Section title={tr(s.projects.scope)}>
                            <div className="space-y-8">
                                {role.sections.map((section) => (
                                    <div key={section.title.en}>
                                        <p className="kicker mb-3">{tr(section.title)}</p>
                                        <ul className="space-y-2.5 border-l border-line pl-5">
                                            {trList(section.items).map((line) => (
                                                <li
                                                    key={line}
                                                    className="flex gap-3 text-[14px] leading-[1.85] text-dim"
                                                >
                                                    <span className="mt-[10px] size-1 shrink-0 rounded-full bg-acid/50" />
                                                    {line}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </Section>
                    </Reveal>
                )}

                <Reveal>
                    <Section title={tr(s.projects.stack)}>
                        <GlowCard className="p-5">
                            <ul className="flex flex-wrap gap-2">
                                {(role?.stack ?? project.tags).map((tech) => (
                                    <li key={tech} className="tag">
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </GlowCard>
                    </Section>
                </Reveal>
            </div>

            <Reveal>
                <Link
                    href={`/projects/${next.slug}`}
                    className="group mt-20 flex items-center justify-between gap-6 border-t border-line pt-8"
                >
                    <div>
                        <p className="kicker mb-2">{tr(s.projects.next)}</p>
                        <p className="font-mono text-lg font-semibold text-ink transition-colors group-hover:text-acid">
                            {next.name}
                        </p>
                    </div>
                    <ArrowRight className="size-5 shrink-0 text-faint transition-all group-hover:translate-x-1 group-hover:text-acid" />
                </Link>
            </Reveal>
        </article>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section>
            <div className="mb-5 flex items-baseline gap-4">
                <h2 className="font-mono text-sm uppercase tracking-[0.16em] text-ink">{title}</h2>
                <span className="h-px flex-1 bg-line" />
            </div>
            {children}
        </section>
    );
}
