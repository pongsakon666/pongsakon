"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";
import { profile } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { openPalette } from "@/lib/bus";

/** An IDE-style status line pinned to the bottom of the viewport. */
export function StatusBar() {
    const pathname = usePathname();
    const { lang, tr } = useLanguage();
    const [clock, setClock] = useState<string | null>(null);

    useEffect(() => {
        const tick = () =>
            setClock(
                new Intl.DateTimeFormat("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                    timeZone: profile.timezone,
                }).format(new Date()),
            );
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="fixed inset-x-0 bottom-0 z-40 hidden h-7 items-center gap-4 border-t border-line bg-void/90 px-4 font-mono text-[11px] text-faint backdrop-blur md:flex">
            <span className="flex items-center gap-1.5 text-acid">
                <span className="size-1.5 rounded-full bg-acid animate-pulse-dot" />
                {tr(s.status.online)}
            </span>

            <span className="text-line-strong">|</span>
            <span className="truncate">~{pathname === "/" ? "/" : pathname}</span>

            <span className="ml-auto flex items-center gap-4">
                <button
                    onClick={openPalette}
                    className="flex items-center gap-1.5 transition-colors hover:text-acid"
                >
                    <Command className="size-3" />K
                </button>
                <span className="text-line-strong">|</span>
                <span className="uppercase">{lang}</span>
                <span className="text-line-strong">|</span>
                <span className="tabular-nums">
                    {tr(s.status.localTime)} {clock ?? "--:--:--"}
                </span>
            </span>
        </div>
    );
}
