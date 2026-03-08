"use client";

import { motion } from "framer-motion";
import { User, Code, Palette, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function About() {
    const { t } = useLanguage();

    const features = [
        {
            icon: <Code className="text-blue-500" />,
            title: t("about_feature_clean_code"),
            description: t("about_feature_clean_code_desc")
        },
        {
            icon: <Palette className="text-purple-500" />,
            title: t("about_feature_ui_ux"),
            description: t("about_feature_ui_ux_desc")
        },
        {
            icon: <Zap className="text-yellow-500" />,
            title: t("about_feature_performance"),
            description: t("about_feature_performance_desc")
        }
    ];

    return (
        <section id="about" className="py-24 bg-secondary/30">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                            <User className="text-primary" />
                            {t("about_title")}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            {t("about_description")}
                        </p>

                        <div className="space-y-6 mb-8">
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-primary">{t("about_education_title")}</h3>
                                <p className="font-medium">{t("about_education_degree")}</p>
                                <p className="text-muted-foreground">{t("about_education_uni")}</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-primary">{t("about_bootcamp_title")}</h3>
                                <p className="font-medium">{t("about_bootcamp_desc")}</p>
                                <p className="text-muted-foreground">{t("about_bootcamp_period")}</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid gap-6"
                    >
                        {features.map((feature, i) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-shadow"
                            >
                                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
