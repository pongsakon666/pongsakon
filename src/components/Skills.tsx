"use client";

import { motion } from "framer-motion";
import { Cpu, Layout, Database, Terminal, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Skills() {
    const { t } = useLanguage();

    const skillCategories = [
        {
            title: t("skills_category_mobile"),
            icon: <Cpu className="w-8 h-8 text-slate-400" />,
            skills: [
                { name: "Flutter / Dart", level: 95 },
                { name: `Kotlin${t("skills_basic_knowledge")}`, level: 70 },
                { name: `Java${t("skills_basic_knowledge")}`, level: 70 },
                { name: `Swift${t("skills_basic_knowledge")}`, level: 70 },
                { name: `JavaScript${t("skills_basic_knowledge")}`, level: 70 }
            ],
            color: "emerald"
        },
        {
            title: t("skills_category_web_fullstack"),
            icon: <Layout className="w-8 h-8 text-slate-400" />,
            skills: [
                { name: "HTML", level: 80 },
                { name: "CSS", level: 80 },
                { name: "TypeScript", level: 60 },
                { name: "Python", level: 50 },
                { name: "SQL", level: 50 },
                { name: "PHP", level: 50 },
                { name: `C++${t("skills_basic_knowledge")}`, level: 70 },
                { name: `C#${t("skills_basic_knowledge")}`, level: 70 }
            ],
            color: "blue"
        },
        {
            title: t("skills_category_framework"),
            icon: <Terminal className="w-8 h-8 text-slate-400" />,
            skills: [
                { name: "React", level: 80 },
                { name: "Next.js", level: 80 },
                { name: "Vue.js", level: 80 },
                { name: "Nuxt.js", level: 80 },
                { name: "Tailwind CSS", level: 50 },
                { name: "GetX", level: 50 },
                { name: "Firebase", level: 50 }
            ],
            color: "orange"
        },
        {
            title: t("skills_category_design"),
            icon: <Terminal className="w-8 h-8 text-slate-400" />,
            skills: [
                { name: "Adobe Photoshop (PS)", level: 85 },
                { name: "Adobe Illustrator (AI)", level: 85 },
                { name: "Adobe After Effects (AE)", level: 85 },
                { name: "Adobe Premiere Pro (PR)", level: 85 },
                { name: "Adobe XD", level: 85 },
                { name: "Figma", level: 85 },
                { name: "Canva", level: 85 }
            ],
            color: "purple"
        },
        {
            title: t("skills_category_tools"),
            icon: <Database className="w-8 h-8 text-slate-400" />,
            isTools: true,
            groups: [
                {
                    name: t("skills_ai_title"),
                    description: t("skills_ai_desc"),
                    items: t("skills_ai_items") as unknown as string[],
                    footer: t("skills_ai_footer"),
                    fullWidth: true
                },
                { name: "Version Control", items: ["Git", "GitHub", "GitLab"] },
                { name: "Code Editor", items: ["Visual Studio Code", "Vim"] },
                { name: "API Testing", items: ["Postman", "Thunder Client"] },
                { name: "Database Tools", items: ["DBeaver", "phpMyAdmin", "MongoDB Compass", "Firebase Console", "supabase", "Google cloud"] },
                { name: "Dev Collaboration", items: ["Notion", "Trello", "ClickUp", "Slack", "Discord"] },
                { name: "Deployment", items: ["Vercel", "AWS"] },
                { name: "Package Manager", items: ["npm", "node js"] },
                { name: "Container", items: ["Docker"] }
            ],
            color: "slate"
        }
    ];

    const SegmentedBar = ({ level }: { level: number }) => {
        const totalSegments = 40;
        const filledSegments = Math.round((level / 100) * totalSegments);

        return (
            <div className="flex gap-[2px] md:gap-1 h-2.5 md:h-3 flex-1 px-0 md:px-4">
                {[...Array(totalSegments)].map((_, i) => (
                    <div
                        key={i}
                        className={`h-full w-[3px] md:w-1.5 rounded-[1px] transition-all duration-1000 ${i < filledSegments
                            ? "bg-white opacity-100 shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                            : "bg-white/10"
                            } ${i >= 20 ? "hidden sm:block" : ""}`}
                        style={{ transitionDelay: `${i * 10}ms` }}
                    />
                ))}
            </div>
        );
    };

    return (
        <section id="skills" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t("skills_title")}</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="flex flex-col gap-8 md:gap-10">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-6 md:p-10 rounded-[2.5rem] md:rounded-[4rem] bg-[#003d4d] border border-white/5 shadow-2xl relative overflow-hidden group"
                        >
                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 md:gap-8 mb-10">
                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-white/20 flex items-center justify-center shrink-0">
                                        {category.icon}
                                    </div>
                                    <div className="pt-0 md:pt-2">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{category.title}</h3>
                                        <p className="text-white/60 text-sm font-medium">Core technical competencies and proficiency</p>
                                    </div>
                                </div>

                                {category.isTools ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                                        {category.groups?.map((group) => (
                                            <div key={group.name} className={`space-y-4 ${group.fullWidth ? "sm:col-span-2" : ""}`}>
                                                <h4 className="text-white/40 text-xs font-black uppercase tracking-widest">{group.name}</h4>
                                                {group.description && (
                                                    <p className="text-white/70 text-sm leading-relaxed mb-6">{group.description}</p>
                                                )}
                                                <div className={`grid grid-cols-1 ${group.fullWidth ? "sm:grid-cols-2" : ""} gap-y-3 gap-x-6`}>
                                                    {group.items.map((item) => (
                                                        <div key={item} className="flex items-center gap-3">
                                                            <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                                                <Check className="w-3 h-3 text-white" />
                                                            </div>
                                                            <span className="text-white font-bold text-sm">{item}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                {group.footer && (
                                                    <p className="text-white/50 text-xs mt-6 italic bg-white/5 p-4 rounded-2xl border border-white/5">{group.footer}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-10">
                                        {category.skills?.map((skill) => {
                                            const isBasic = skill.name.includes(t("skills_basic_knowledge"));
                                            const baseName = isBasic ? skill.name.replace(t("skills_basic_knowledge"), "") : skill.name;

                                            return (
                                                <div key={skill.name} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                                                    <div className="flex justify-between items-center w-full md:w-32 shrink-0">
                                                        <span className="text-white text-sm md:text-base font-bold">{baseName}</span>
                                                        {isBasic ? (
                                                            <span className="text-white/80 text-xs md:text-sm font-medium md:hidden italic">
                                                                {t("skills_basic_knowledge")}
                                                            </span>
                                                        ) : (
                                                            <span className="text-white text-sm font-bold md:hidden">{skill.level}%</span>
                                                        )}
                                                    </div>

                                                    {!isBasic ? (
                                                        <>
                                                            <SegmentedBar level={skill.level} />
                                                            <span className="text-white font-bold w-12 text-right hidden md:block">{skill.level}%</span>
                                                        </>
                                                    ) : (
                                                        <div className="flex-1 flex justify-end">
                                                            <span className="text-white/80 text-sm font-medium hidden md:block italic">
                                                                {t("skills_basic_knowledge")}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Subtle gradient hover effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
