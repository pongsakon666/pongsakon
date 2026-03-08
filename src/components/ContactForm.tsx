"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, MapPin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function ContactForm() {
    const { t } = useLanguage();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                body: JSON.stringify(data),
                headers: { "Content-Type": "application/json" }
            });

            if (response.ok) {
                setSuccess(true);
                (e.target as HTMLFormElement).reset();
            }
        } catch (error) {
            console.error("Submission failed", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-secondary/30">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("contact_title")}</h2>
                        <p className="text-lg text-muted-foreground mb-12">
                            {t("contact_subtitle")}
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center text-primary shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{t("contact_email")}</h4>
                                    <p className="text-muted-foreground">Pongsakon666.w@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center text-primary shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{t("contact_phone")}</h4>
                                    <p className="text-muted-foreground">063-516-3310</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{t("contact_location")}</h4>
                                    <p className="text-muted-foreground">{t("thailand")}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-8 md:p-12 rounded-3xl bg-background border border-border shadow-xl"
                    >
                        {success ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
                                    <Send size={40} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{t("contact_success_title")}</h3>
                                <p className="text-muted-foreground mb-8">
                                    {t("contact_success_desc")}
                                </p>
                                <button
                                    onClick={() => setSuccess(false)}
                                    className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold"
                                >
                                    {t("contact_send_another")}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">{t("contact_name")}</label>
                                        <input
                                            name="name"
                                            required
                                            className="w-full px-6 py-4 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                                            placeholder={t("contact_name_placeholder")}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">{t("contact_label_email")}</label>
                                        <input
                                            name="email"
                                            type="email"
                                            required
                                            className="w-full px-6 py-4 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">{t("contact_subject")}</label>
                                    <input
                                        name="subject"
                                        required
                                        className="w-full px-6 py-4 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                                        placeholder={t("contact_subject_placeholder")}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">{t("contact_message")}</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={5}
                                        className="w-full px-6 py-4 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                                        placeholder={t("contact_message_placeholder")}
                                    />
                                </div>
                                <button
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? t("contact_sending") : t("contact_send")}
                                    <Send size={20} />
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
