"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Experience() {
    const { t } = useLanguage();

    const experiences = [
        {
            title: t("exp_websell_title"),
            company: t("exp_freelance"),
            period: t("exp_quiz_period"),
            description: t("exp_websell_desc"),
            link: "https://websellweb.vercel.app/"
        },
        {
            title: t("exp_topup_title"),
            company: t("exp_freelance"),
            period: t("exp_quiz_period"),
            description: t("exp_topup_desc"),
            link: "https://easytopupgame.vercel.app/"
        },
        {
            title: t("exp_quiz_title"),
            company: t("exp_freelance"),
            period: t("exp_quiz_period"),
            description: t("exp_quiz_desc"),
            link: "https://quizgameoligio.web.app/" // Placeholder URL
        },
        {
            title: t("exp_mobile_dev"),
            company: "BANGKOK DRUGSTORE COMPANY LIMITED",
            period: t("exp_period_2years"),
            description: t("exp_desc"),
            link: "https://play.google.com/store/apps/details?id=com.bds.mobile&hl=th"
        }
    ];

    return (
        <section id="experience" className="py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                        <Briefcase className="text-primary" />
                        {t("exp_title")}
                    </h2>

                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="relative pl-8 pb-12 last:pb-0 border-l-2 border-border"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-9px] top-0 w-4 h-4 bg-primary rounded-full border-4 border-background" />

                            <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                    <h3 className="text-xl font-bold">{exp.title}</h3>
                                    <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                                        <Calendar size={14} />
                                        {exp.period}
                                    </div>
                                </div>
                                <h4 className="text-lg font-medium text-muted-foreground mb-6 uppercase tracking-wider">{exp.company}</h4>

                                <div className="space-y-6">
                                    {(exp.description as string).split('\n\n').map((item: string, index: number) => {
                                        if (item.startsWith('###')) {
                                            const [title, ...content] = item.replace('### ', '').split('\n');
                                            return (
                                                <div key={index} className="space-y-2">
                                                    <h5 className="text-primary font-bold text-sm uppercase tracking-widest">{title}</h5>
                                                    <div className="text-muted-foreground leading-relaxed pl-4 border-l border-primary/20">
                                                        {content.join('\n').split('\n').map((line: string, lIdx: number) => (
                                                            <div key={lIdx} className="mb-1">
                                                                {line.startsWith('- ') ? (
                                                                    <span className="flex items-start gap-2">
                                                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                                                                        {line.replace('- ', '')}
                                                                    </span>
                                                                ) : line}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return <p key={index} className="text-muted-foreground leading-relaxed">{item}</p>;
                                    })}
                                </div>

                                {exp.link && exp.link !== "#" && (
                                    <div className="mt-8 pt-6 border-t border-border">
                                        <a
                                            href={exp.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-primary font-bold hover:underline group/link"
                                        >
                                            {t("exp_view_project")}
                                            <ExternalLink size={16} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
