"use client";

import { Reveal } from "./Reveal";

export function SectionTitle({
    index,
    title,
    note,
}: {
    index: string;
    title: string;
    note?: string;
}) {
    return (
        <Reveal className="mb-12 sm:mb-16">
            <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-acid">{index}</span>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
                <span className="h-px flex-1 translate-y-[-2px] bg-line" />
            </div>
            {note && <p className="mt-4 max-w-xl text-sm leading-relaxed text-dim">{note}</p>}
        </Reveal>
    );
}
