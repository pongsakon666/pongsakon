import type { MetadataRoute } from "next";
import { SITE_URL, navItems, projects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const pages = navItems.map((item) => ({
        url: `${SITE_URL}${item.href === "/" ? "" : item.href}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: item.href === "/" ? 1 : 0.8,
    }));

    const caseStudies = projects.map((project) => ({
        url: `${SITE_URL}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: "yearly" as const,
        priority: 0.6,
    }));

    return [...pages, ...caseStudies];
}
