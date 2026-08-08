import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/experience/Timeline";
import { s } from "@/data/strings";

export const metadata: Metadata = {
    title: "Experience",
    description:
        "Two years building a production Flutter app for a pharmacy retailer, plus three full-stack platforms shipped solo as a freelancer.",
    alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
    return (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <PageHeader path="/experience" title={s.experience.title} lead={s.experience.lead} />
            <Timeline />
        </div>
    );
}
