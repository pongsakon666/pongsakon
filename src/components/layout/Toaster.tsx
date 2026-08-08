"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { EVENTS } from "@/lib/bus";

export function Toaster() {
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        const onToast = (e: Event) => {
            setMessage((e as CustomEvent<string>).detail);
            clearTimeout(timer);
            timer = setTimeout(() => setMessage(null), 2600);
        };
        window.addEventListener(EVENTS.toast, onToast);
        return () => {
            window.removeEventListener(EVENTS.toast, onToast);
            clearTimeout(timer);
        };
    }, []);

    return (
        <div
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-14 z-[95] flex justify-center px-4"
        >
            <AnimatePresence>
                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center gap-2.5 rounded-lg border border-acid/30 bg-surface/95 px-4 py-2.5 font-mono text-[12px] text-ink shadow-xl shadow-black/50 backdrop-blur"
                    >
                        <Check className="size-3.5 text-acid" />
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
