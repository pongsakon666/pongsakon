"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { GlowCard } from "@/components/ui/GlowCard";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
    const { tr } = useLanguage();

    return (
        <GlowCard as="article" className="group flex h-full flex-col overflow-hidden">
            <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-surface-2"
                aria-label={project.name}
            >
                {project.image ? (
                    <Image
                        src={project.image}
                        alt=""
                        fill
                        priority={priority}
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-grid">
                        <span className="font-mono text-3xl font-bold text-line-strong">
                            {project.name
                                .split(" ")
                                .map((w) => w[0])
                                .join("")}
                        </span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
                <span className="absolute right-3 top-3 rounded border border-line bg-void/70 px-2 py-0.5 font-mono text-[10px] text-dim backdrop-blur">
                    {project.year}
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-mono text-base font-semibold text-ink">
                    <Link href={`/projects/${project.slug}`} className="hover:text-acid">
                        {project.name}
                    </Link>
                </h3>
                <p className="mt-1 text-[13px] text-faint">{tr(project.title)}</p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-dim">{tr(project.summary)}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                        <li key={tag} className="tag">
                            {tag}
                        </li>
                    ))}
                </ul>

                <div className="mt-6 flex items-center gap-4 border-t border-line pt-4 font-mono text-[12px]">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="flex items-center gap-1.5 text-acid transition-opacity hover:opacity-80"
                    >
                        {tr(s.common.details)}
                        <ArrowUpRight className="size-3.5" />
                    </Link>
                    {project.demo && (
                        <a
                            href={project.demo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto flex items-center gap-1.5 text-faint transition-colors hover:text-ink"
                        >
                            <ExternalLink className="size-3.5" />
                            {tr(
                                project.demo.kind === "playstore"
                                    ? s.common.openPlayStore
                                    : s.common.openSite,
                            )}
                        </a>
                    )}
                </div>
            </div>
        </GlowCard>
    );
}
