import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectBySlug, projects } from "@/data/content";
import { ProjectCase } from "@/components/projects/ProjectCase";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project) return {};

    return {
        title: project.name,
        description: project.summary.en,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            title: `${project.name} — ${project.title.en}`,
            description: project.summary.en,
            type: "article",
            images: project.image ? [{ url: project.image }] : undefined,
        },
    };
}

export default async function ProjectPage({ params }: Params) {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project) notFound();

    return <ProjectCase project={project} />;
}
