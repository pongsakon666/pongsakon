"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Hero() {
    const { t } = useLanguage();
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float [animation-delay:1.5s]" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20"
                >
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    {t("hero_available")}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                >
                    {t("hero_title_1")} <br />
                    <span className="text-gradient">{t("hero_title_2")}</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-1xl md:text-2xl font-medium text-muted-foreground mb-10 max-w-2xl mx-auto"
                >
                    {t("hero_subtitle")}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="#projects"
                        className="group px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/25"
                    >
                        {t("hero_view_projects")}
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </a>
                    <a
                        href="/ResumePongsakon.pdf"
                        className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-semibold flex items-center gap-2 hover:bg-secondary/80 transition-all border border-border"
                    >
                        <Download size={20} />
                        {t("hero_download_cv")}
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto pt-10 border-t border-border/50"
                >
                    <div>
                        <div className="text-3xl font-bold text-gradient mb-1">2+</div>
                        <div className="text-sm text-muted-foreground">{t("hero_years_stat")}</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-gradient mb-1">3+</div>
                        <div className="text-sm text-muted-foreground">{t("hero_projects_stat")}</div>
                    </div>
                    <div className="col-span-2 md:col-span-1 border-t md:border-t-0 pt-8 md:pt-0 border-border/50">
                        <div className="text-3xl font-bold text-gradient mb-1">100%</div>
                        <div className="text-sm text-muted-foreground">{t("hero_satisfaction_stat")}</div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-1 h-2 bg-muted-foreground rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
