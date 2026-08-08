import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SkillsView } from "@/components/skills/SkillsView";
import { s } from "@/data/strings";

export const metadata: Metadata = {
    title: "Skills",
    description:
        "Flutter, Dart, Next.js, React, TypeScript, Supabase and Firebase — graded honestly by how much production work each one has carried.",
    alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
    return (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <PageHeader path="/skills" title={s.skills.title} lead={s.skills.lead} />
            <SkillsView />
        </div>
    );
}
