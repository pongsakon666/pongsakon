"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowUpRight,
    Copy,
    CornerDownLeft,
    FileText,
    FolderGit2,
    Github,
    Languages,
    Search,
    Sparkles,
    SquareTerminal,
} from "lucide-react";
import { navItems, profile, projects } from "@/data/content";
import { s } from "@/data/strings";
import { useLanguage } from "@/lib/language-context";
import { EVENTS, isTypingTarget, toast, toggleMatrix } from "@/lib/bus";
import { cn } from "@/lib/utils";

type Item = {
    id: string;
    group: string;
    label: string;
    hint?: string;
    keywords: string;
    icon: React.ReactNode;
    run: () => void;
};

export function CommandPalette() {
    const router = useRouter();
    const { tr, toggle: toggleLang, lang } = useLanguage();
    const reduce = useReducedMotion();

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => {
        setOpen(false);
        setQuery("");
        setActive(0);
    }, []);

    const go = useCallback(
        (href: string) => {
            close();
            router.push(href);
        },
        [close, router],
    );

    const items = useMemo<Item[]>(() => {
        const nav: Item[] = navItems.map((n) => ({
            id: `nav:${n.href}`,
            group: tr(s.palette.groupNav),
            label: tr(n.label),
            hint: n.href,
            keywords: `${n.cmd} ${n.href} ${n.label.en} ${n.label.th}`,
            icon: <SquareTerminal className="size-4" />,
            run: () => go(n.href),
        }));

        const proj: Item[] = projects.map((p) => ({
            id: `project:${p.slug}`,
            group: tr(s.palette.groupProjects),
            label: p.name,
            hint: tr(p.title),
            keywords: `${p.name} ${p.slug} ${p.tags.join(" ")} ${p.title.en} ${p.title.th}`,
            icon: <FolderGit2 className="size-4" />,
            run: () => go(`/projects/${p.slug}`),
        }));

        const actions: Item[] = [
            {
                id: "action:cv",
                group: tr(s.palette.groupActions),
                label: tr(s.palette.openCV),
                keywords: "cv resume pdf เรซูเม่ ประวัติ",
                icon: <FileText className="size-4" />,
                run: () => {
                    close();
                    window.open(profile.resume, "_blank", "noopener,noreferrer");
                },
            },
            {
                id: "action:email",
                group: tr(s.palette.groupActions),
                label: tr(s.palette.copyEmail),
                hint: profile.email,
                keywords: "email copy mail อีเมล คัดลอก",
                icon: <Copy className="size-4" />,
                run: () => {
                    close();
                    navigator.clipboard
                        ?.writeText(profile.email)
                        .then(() => toast(`${tr(s.common.copied)} — ${profile.email}`))
                        .catch(() => toast(profile.email));
                },
            },
            {
                id: "action:github",
                group: tr(s.palette.groupActions),
                label: tr(s.palette.openGithub),
                keywords: "github source code repo",
                icon: <Github className="size-4" />,
                run: () => {
                    close();
                    window.open(profile.github, "_blank", "noopener,noreferrer");
                },
            },
            {
                id: "action:lang",
                group: tr(s.palette.groupActions),
                label: `${tr(s.palette.switchLang)} → ${lang === "en" ? "ไทย" : "English"}`,
                keywords: "language lang english thai ภาษา ไทย อังกฤษ",
                icon: <Languages className="size-4" />,
                run: () => {
                    close();
                    toggleLang();
                },
            },
            {
                id: "action:matrix",
                group: tr(s.palette.groupActions),
                label: tr(s.palette.matrix),
                hint: "↑↑↓↓←→←→BA",
                keywords: "matrix rain easter egg fun เมทริกซ์",
                icon: <Sparkles className="size-4" />,
                run: () => {
                    close();
                    toggleMatrix();
                },
            },
        ];

        return [...nav, ...proj, ...actions];
    }, [tr, lang, go, close, toggleLang]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter((item) =>
            `${item.label} ${item.hint ?? ""} ${item.keywords}`.toLowerCase().includes(q),
        );
    }, [items, query]);

    /* ---------------------------------------------------------- shortcuts */

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const isK = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
            if (isK) {
                e.preventDefault();
                setOpen((v) => !v);
                return;
            }
            if (e.key === "/" && !open && !isTypingTarget(e.target)) {
                e.preventDefault();
                setOpen(true);
            }
        };
        window.addEventListener("keydown", onKey);
        const onOpen = () => setOpen(true);
        window.addEventListener(EVENTS.openPalette, onOpen);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener(EVENTS.openPalette, onOpen);
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;

        // Hand focus back to whatever opened the palette once it closes.
        const previous = document.activeElement as HTMLElement | null;
        const id = window.setTimeout(() => inputRef.current?.focus(), 10);
        const { overflow } = document.body.style;
        document.body.style.overflow = "hidden";

        return () => {
            window.clearTimeout(id);
            document.body.style.overflow = overflow;
            previous?.focus?.();
        };
    }, [open]);

    useEffect(() => {
        listRef.current
            ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
            ?.scrollIntoView({ block: "nearest" });
    }, [active]);

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            e.preventDefault();
            close();
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => (results.length ? (i + 1) % results.length : 0));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
        } else if (e.key === "Enter") {
            e.preventDefault();
            results[active]?.run();
        }
    };

    /* -------------------------------------------------------------- render */

    let lastGroup = "";

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.15 }}
                >
                    <div
                        className="absolute inset-0 bg-void/80 backdrop-blur-sm"
                        onClick={close}
                        aria-hidden
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Command palette"
                        onKeyDown={onKeyDown}
                        initial={reduce ? false : { opacity: 0, y: -12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                        transition={{ duration: reduce ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-line-strong bg-surface/95 shadow-2xl shadow-black/70 backdrop-blur-xl"
                    >
                        <div className="flex items-center gap-3 border-b border-line px-4">
                            <Search className="size-4 shrink-0 text-acid" />
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActive(0);
                                }}
                                placeholder={tr(s.palette.placeholder)}
                                className="w-full bg-transparent py-4 font-mono text-sm text-ink outline-none placeholder:text-faint"
                                autoComplete="off"
                                spellCheck={false}
                            />
                            <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">
                                ESC
                            </kbd>
                        </div>

                        <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
                            {results.length === 0 && (
                                <p className="px-3 py-8 text-center font-mono text-sm text-faint">
                                    {tr(s.palette.empty)}
                                </p>
                            )}

                            {results.map((item, i) => {
                                const showGroup = item.group !== lastGroup;
                                lastGroup = item.group;
                                return (
                                    <div key={item.id}>
                                        {showGroup && (
                                            <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                                                {item.group}
                                            </p>
                                        )}
                                        <button
                                            data-index={i}
                                            onMouseMove={() => setActive(i)}
                                            onClick={item.run}
                                            className={cn(
                                                "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors",
                                                i === active
                                                    ? "bg-acid/12 text-ink"
                                                    : "text-dim hover:bg-white/[0.03]",
                                            )}
                                        >
                                            <span className={i === active ? "text-acid" : "text-faint"}>
                                                {item.icon}
                                            </span>
                                            <span className="min-w-0 flex-1 truncate text-sm">
                                                {item.label}
                                            </span>
                                            {item.hint && (
                                                <span className="hidden shrink-0 font-mono text-[11px] text-faint sm:block">
                                                    {item.hint}
                                                </span>
                                            )}
                                            {i === active && (
                                                <CornerDownLeft className="size-3.5 shrink-0 text-acid" />
                                            )}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-faint">
                            <span className="flex items-center gap-1.5">
                                <kbd className="rounded border border-line px-1">↑</kbd>
                                <kbd className="rounded border border-line px-1">↓</kbd>
                                {tr(s.palette.select)}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <kbd className="rounded border border-line px-1">↵</kbd>
                                {tr(s.palette.hint)}
                            </span>
                            <span className="ml-auto flex items-center gap-1.5">
                                <ArrowUpRight className="size-3" />
                                {profile.handle}
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
