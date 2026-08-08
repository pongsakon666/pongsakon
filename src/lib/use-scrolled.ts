"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
    window.addEventListener("scroll", onChange, { passive: true });
    return () => window.removeEventListener("scroll", onChange);
}

/** True once the page has scrolled past `threshold`. Reads the DOM, not state. */
export function useScrolled(threshold = 12) {
    return useSyncExternalStore(
        subscribe,
        () => window.scrollY > threshold,
        () => false,
    );
}
