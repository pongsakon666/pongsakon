"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Projects() {
    const { t } = useLanguage();

    const projects = [
        {
            title: t("project_1_title"),
            description: t("project_1_desc"),
            image: "/projects/exp_quiz_title.png",
            tags: ["Next.js", "Firebase", "Vercel"],
            github: "https://github.com/pongsakon666",
            demo: "https://quizgameoligio.web.app/"
        },
        {
            title: t("project_2_title"),
            description: t("project_2_desc"),
            image: "/projects/gametopup.png",
            tags: ["Next.js", "Supabase", "Vercel"],
            github: "https://github.com/pongsakon666",
            demo: "https://easytopupgame.vercel.app/"
        },
        {
            title: t("project_3_title"),
            description: t("project_3_desc"),
            image: "/projects/websellseb.png",
            tags: ["Next.js", "Firebase", "Vercel"],
            github: "https://github.com/pongsakon666",
            demo: "#"
        }
    ];

    return (
        <section id="projects" className="py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                        <Folder className="text-gradient" />
                        {t("projects_title")}
                    </h2>

                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group rounded-3xl overflow-hidden bg-card border border-border hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="relative aspect-video overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <a href={project.github} className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.demo} className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                                <p className="text-muted-foreground mb-6 line-clamp-2">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="text-xs font-bold uppercase tracking-wider text-primary">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
