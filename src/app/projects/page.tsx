import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { s } from "@/data/strings";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Four production systems: a Flutter pharmacy app on Google Play, a game top-up platform, a template marketplace and a campaign quiz web app.",
    alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
    return (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <PageHeader path="/projects" title={s.projects.title} lead={s.projects.lead} />
            <ProjectGrid />
        </div>
    );
}
