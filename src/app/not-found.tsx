"use client";

import Link from "next/link";
import { ArrowLeft, Command } from "lucide-react";
import { s } from "@/data/strings";
import { navItems } from "@/data/content";
import { useLanguage } from "@/lib/language-context";
import { openPalette } from "@/lib/bus";
import { TerminalWindow, TypedBlock, type Line } from "@/components/ui/Terminal";

const LINES: Line[] = [
    [{ t: "❯ ", c: "text-acid" }, { t: "resolve --route", c: "text-ink" }],
    [{ t: "Error: ", c: "text-magenta" }, { t: "ENOENT — no such route", c: "text-dim" }],
    [{ t: "  at Router.resolve (app/router.ts:404)", c: "text-faint" }],
    [{ t: "" }],
    [{ t: "hint: ", c: "text-amber" }, { t: "try one of the paths below ↓", c: "text-dim" }],
];

export default function NotFound() {
    const { tr } = useLanguage();

    return (
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-2xl flex-col justify-center px-5 py-20 sm:px-8">
            <p className="font-mono text-[10rem] font-bold leading-none tracking-tighter text-line-strong/40 sm:text-[13rem]">
                404
            </p>

            <h1 className="-mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                {tr(s.notFound.title)}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-dim">{tr(s.notFound.body)}</p>

            <div className="mt-10">
                <TerminalWindow title="router — error">
                    <TypedBlock lines={LINES} speed={18} />
                </TerminalWindow>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
                {navItems.map((item) => (
                    <li key={item.href}>
                        <Link href={item.href} className="tag transition-colors hover:!text-acid">
                            {item.href}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/" className="btn btn-primary">
                    <ArrowLeft className="size-4" />
                    {tr(s.notFound.home)}
                </Link>
                <button onClick={openPalette} className="btn btn-ghost">
                    <Command className="size-4" />K
                </button>
            </div>
        </div>
    );
}
