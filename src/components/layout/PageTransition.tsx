"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Fades each route in and sweeps a hairline across the top on navigation. */
export function PageTransition({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const reduce = useReducedMotion();

    if (reduce) return <>{children}</>;

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
            <motion.span
                aria-hidden
                initial={{ scaleX: 0, opacity: 1 }}
                animate={{ scaleX: 1, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed inset-x-0 top-0 z-[59] h-px origin-left bg-acid"
            />
            {children}
        </motion.div>
    );
}
