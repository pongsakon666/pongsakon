"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { useScrolled } from "@/lib/use-scrolled";
import { openPalette } from "@/lib/bus";
import { cn } from "@/lib/utils";

export function Navbar() {
    const pathname = usePathname();
    const { lang, setLang, tr } = useLanguage();
    const scrolled = useScrolled();
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                scrolled
                    ? "border-b border-line bg-bg/80 backdrop-blur-xl"
                    : "border-b border-transparent",
            )}
        >
            <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
                <Link
                    href="/"
                    className="group shrink-0 font-mono text-sm font-bold tracking-tight text-ink"
                >
                    <span className="text-acid">{profile.codename}</span>
                    <span className="ml-px inline-block h-3.5 w-[7px] translate-y-[1px] bg-acid animate-blink group-hover:bg-acid-soft" />
                </Link>

                {/* desktop nav */}
                <ul className="mx-auto hidden items-center gap-1 md:flex">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={cn(
                                    "relative rounded-md px-3 py-2 font-mono text-[13px] transition-colors",
                                    isActive(item.href)
                                        ? "text-acid"
                                        : "text-dim hover:text-ink",
                                )}
                            >
                                {tr(item.label)}
                                {isActive(item.href) && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-x-2 -bottom-px h-px bg-acid"
                                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                    />
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="ml-auto flex items-center gap-2 md:ml-0">
                    {/* command palette trigger */}
                    <button
                        onClick={openPalette}
                        aria-label="Open command palette"
                        className="hidden items-center gap-2 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] text-faint transition-colors hover:border-line-strong hover:text-dim sm:flex"
                    >
                        <Command className="size-3" />K
                    </button>

                    {/* language */}
                    <div className="flex items-center rounded-md border border-line p-0.5">
                        {(["en", "th"] as const).map((code) => (
                            <button
                                key={code}
                                onClick={() => setLang(code)}
                                aria-pressed={lang === code}
                                className={cn(
                                    "rounded px-2 py-1 font-mono text-[11px] uppercase transition-colors",
                                    lang === code
                                        ? "bg-acid/15 text-acid"
                                        : "text-faint hover:text-dim",
                                )}
                            >
                                {code}
                            </button>
                        ))}
                    </div>

                    <Link href="/contact" className="btn btn-primary hidden !py-1.5 !text-[12px] sm:inline-flex">
                        {tr(s.common.hireMe)}
                    </Link>

                    <button
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                        className="rounded-md border border-line p-1.5 text-dim md:hidden"
                    >
                        {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                    </button>
                </div>
            </nav>

            {/* mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-b border-line bg-bg/95 backdrop-blur-xl md:hidden"
                    >
                        <ul className="mx-auto max-w-6xl px-5 py-3">
                            {navItems.map((item, i) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={cn(
                                            "flex items-center justify-between border-b border-line/60 py-3.5 font-mono text-sm last:border-0",
                                            isActive(item.href) ? "text-acid" : "text-dim",
                                        )}
                                    >
                                        {tr(item.label)}
                                        <span className="text-[11px] text-faint">
                                            0{i + 1}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
