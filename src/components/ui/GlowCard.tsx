"use client";

import { useCallback, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Wraps content in a bordered panel whose edge lights up around the pointer.
 * Pure CSS variables — no re-render per mouse move.
 */
export function GlowCard({
    children,
    className,
    as: Tag = "div",
}: {
    children: ReactNode;
    className?: string;
    as?: "div" | "article" | "li";
}) {
    const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, []);

    return (
        <Tag
            onMouseMove={onMove}
            className={cn(
                "glow-card panel transition-colors duration-300 hover:border-line-strong",
                className,
            )}
        >
            {children}
        </Tag>
    );
}
