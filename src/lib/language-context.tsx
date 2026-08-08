"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { Loc, LocList } from "@/data/content";

export type Lang = "en" | "th";

const STORAGE_KEY = "pk.lang";
const CHANGE_EVENT = "pk:lang-change";

/**
 * The language preference lives in localStorage, which is an external store —
 * so it is read through useSyncExternalStore rather than an effect. The server
 * snapshot is always "en", which keeps hydration deterministic.
 */
const store = {
    subscribe(onChange: () => void) {
        window.addEventListener(CHANGE_EVENT, onChange);
        window.addEventListener("storage", onChange);
        return () => {
            window.removeEventListener(CHANGE_EVENT, onChange);
            window.removeEventListener("storage", onChange);
        };
    },
    get(): Lang {
        try {
            return window.localStorage.getItem(STORAGE_KEY) === "th" ? "th" : "en";
        } catch {
            return "en";
        }
    },
    set(next: Lang) {
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // private mode — the preference simply won't persist
        }
        document.documentElement.lang = next;
        window.dispatchEvent(new Event(CHANGE_EVENT));
    },
};

const serverSnapshot = (): Lang => "en";

type Ctx = {
    lang: Lang;
    setLang: (lang: Lang) => void;
    toggle: () => void;
    /** Resolve a bilingual string. */
    tr: (value: Loc) => string;
    /** Resolve a bilingual string list. */
    trList: (value: LocList) => string[];
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const lang = useSyncExternalStore(store.subscribe, store.get, serverSnapshot);

    const setLang = useCallback((next: Lang) => store.set(next), []);
    const toggle = useCallback(() => store.set(store.get() === "en" ? "th" : "en"), []);

    const tr = useCallback((value: Loc) => value?.[lang] ?? value?.en ?? "", [lang]);
    const trList = useCallback((value: LocList) => value?.[lang] ?? value?.en ?? [], [lang]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, toggle, tr, trList }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLanguage must be used within <LanguageProvider>");
    return ctx;
}
