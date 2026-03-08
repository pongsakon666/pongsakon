"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";

export function Navbar() {
    const { language, setLanguage, t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLinks = [
        { name: t("nav_about"), href: "#about" },
        { name: t("nav_experience"), href: "#experience" },
        { name: t("nav_skills"), href: "#skills" },
        { name: t("nav_projects"), href: "#projects" },
        { name: t("nav_contact"), href: "#contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-border py-4"
                    : "bg-transparent border-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <motion.a
                    href="#"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold text-gradient"
                >
                    Pongsakon.Dev
                </motion.a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            {link.name}
                        </motion.a>
                    ))}
                    <div className="flex items-center gap-4 ml-4">
                        <a href="https://github.com/pongsakon666" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-muted-foreground">
                            <Github size={20} />
                        </a>
                        <a href="#" className="hover:text-primary transition-colors text-muted-foreground">
                            <Linkedin size={20} />
                        </a>
                        <div className="flex items-center gap-1 bg-secondary/50 rounded-full p-1 border border-border ml-2">
                            <button
                                onClick={() => setLanguage("en")}
                                className={cn(
                                    "px-2 py-0.5 rounded-full text-xs font-bold transition-all",
                                    language === "en" ? "bg-primary text-primary-foreground" : "hover:bg-background"
                                )}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLanguage("th")}
                                className={cn(
                                    "px-2 py-0.5 rounded-full text-xs font-bold transition-all",
                                    language === "th" ? "bg-primary text-primary-foreground" : "hover:bg-background"
                                )}
                            >
                                TH
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Nav Toggle */}
                <button
                    className="md:hidden text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex gap-4 pt-4 border-t border-border">
                                <a href="https://github.com/pongsakon666" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                                    <Github size={24} />
                                </a>
                                <a href="#" className="text-muted-foreground">
                                    <Linkedin size={24} />
                                </a>
                                <a href="#" className="text-muted-foreground">
                                    <Mail size={24} />
                                </a>
                            </div>
                            <div className="flex items-center gap-2 pt-4 border-t border-border">
                                <Globe size={20} className="text-muted-foreground" />
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => { setLanguage("en"); setIsOpen(false); }}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-sm font-bold transition-all border",
                                            language === "en" ? "bg-primary text-primary-foreground border-primary" : "bg-secondary/50 border-border"
                                        )}
                                    >
                                        English
                                    </button>
                                    <button
                                        onClick={() => { setLanguage("th"); setIsOpen(false); }}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-sm font-bold transition-all border",
                                            language === "th" ? "bg-primary text-primary-foreground border-primary" : "bg-secondary/50 border-border"
                                        )}
                                    >
                                        ไทย
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
