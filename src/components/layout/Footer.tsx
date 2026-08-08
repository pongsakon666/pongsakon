"use client";

import Link from "next/link";
import { Github, Mail, Phone } from "lucide-react";
import { navItems, profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
    const { tr } = useLanguage();
    const year = new Date().getFullYear();

    return (
        <footer className="mt-24 border-t border-line bg-void/40">
            <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                        <p className="font-mono text-sm font-bold text-acid">{profile.codename}</p>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-dim">
                            {tr(profile.role)} — {tr(profile.location)}
                        </p>
                        <p className="mt-5 font-mono text-[11px] text-faint">
                            {tr(s.footer.tip)}{" "}
                            <kbd className="rounded border border-line px-1.5 py-0.5 text-ink">⌘K</kbd>{" "}
                            {tr(s.footer.tipEnd)}
                        </p>
                    </div>

                    <nav>
                        <p className="kicker mb-4">{tr(s.footer.index)}</p>
                        <ul className="space-y-2.5">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="font-mono text-[13px] text-dim transition-colors hover:text-acid"
                                    >
                                        {tr(item.label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <p className="kicker mb-4">contact</p>
                        <ul className="space-y-2.5 font-mono text-[13px]">
                            <li>
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="flex items-center gap-2 break-all text-dim transition-colors hover:text-acid"
                                >
                                    <Mail className="size-3.5 shrink-0" />
                                    {profile.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`tel:${profile.phoneHref}`}
                                    className="flex items-center gap-2 text-dim transition-colors hover:text-acid"
                                >
                                    <Phone className="size-3.5 shrink-0" />
                                    {profile.phone}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-dim transition-colors hover:text-acid"
                                >
                                    <Github className="size-3.5 shrink-0" />
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} {tr(profile.name)}. {tr(s.footer.rights)}
                    </p>
                    <p>{tr(s.footer.built)}</p>
                </div>
            </div>
        </footer>
    );
}
