"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
    const { tr } = useLanguage();

    return (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionTitle
                index="02"
                title={tr(s.home.featuredTitle)}
                note={tr(s.home.featuredNote)}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.slice(0, 3).map((project, i) => (
                    <Reveal key={project.slug} delay={i * 0.06}>
                        <ProjectCard project={project} priority={i === 0} />
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.12}>
                <div className="mt-10 flex justify-center">
                    <Link href="/projects" className="btn btn-ghost group">
                        {tr(s.home.seeAll)}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </Reveal>
        </section>
    );
}
