"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid() {
    const { tr } = useLanguage();
    const reduce = useReducedMotion();
    const [filter, setFilter] = useState<string | null>(null);

    const tags = useMemo(() => {
        const counts = new Map<string, number>();
        for (const project of projects) {
            for (const tag of project.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
        }
        return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    }, []);

    const visible = filter ? projects.filter((p) => p.tags.includes(filter)) : projects;

    return (
        <>
            <div className="mb-10 flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                    {tr(s.projects.filter)}
                </span>

                <button
                    onClick={() => setFilter(null)}
                    className={cn(
                        "tag transition-colors",
                        !filter && "!border-acid/50 !bg-acid/10 !text-acid",
                    )}
                >
                    {tr(s.common.all)} ({projects.length})
                </button>

                {tags.map(([tag, count]) => (
                    <button
                        key={tag}
                        onClick={() => setFilter(tag === filter ? null : tag)}
                        className={cn(
                            "tag transition-colors hover:border-line-strong hover:text-ink",
                            filter === tag && "!border-acid/50 !bg-acid/10 !text-acid",
                        )}
                    >
                        {tag} ({count})
                    </button>
                ))}
            </div>

            <motion.div layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                    {visible.map((project, i) => (
                        <motion.div
                            key={project.slug}
                            layout={!reduce}
                            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <ProjectCard project={project} priority={i < 2} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {visible.length === 0 && (
                <p className="py-16 text-center font-mono text-sm text-faint">
                    {tr(s.projects.empty)}
                </p>
            )}
        </>
    );
}
