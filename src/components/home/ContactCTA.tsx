"use client";

import Link from "next/link";
import { ArrowRight, Copy } from "lucide-react";
import { profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { toast } from "@/lib/bus";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCTA() {
    const { tr } = useLanguage();

    const copyEmail = () => {
        navigator.clipboard
            ?.writeText(profile.email)
            .then(() => toast(`${tr(s.common.copied)} — ${profile.email}`))
            .catch(() => toast(profile.email));
    };

    return (
        <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
            <Reveal>
                <div className="panel relative overflow-hidden p-8 text-center sm:p-14">
                    <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
                    <div className="absolute -top-24 left-1/2 -z-10 h-64 w-96 -translate-x-1/2 rounded-full bg-acid/10 blur-3xl" />

                    <p className="kicker mb-5">./contact --start</p>
                    <h2 className="mx-auto max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
                        {tr(s.home.ctaTitle)}
                    </h2>
                    <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-dim">
                        {tr(s.home.ctaBody)}
                    </p>

                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                        <Link href="/contact" className="btn btn-primary group">
                            {tr(s.contact.send)}
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <button onClick={copyEmail} className="btn btn-ghost">
                            <Copy className="size-4" />
                            {profile.email}
                        </button>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
