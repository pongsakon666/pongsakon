/** Tiny window-event bus so unrelated islands can talk without a provider. */

export const EVENTS = {
    openPalette: "pk:palette-open",
    toggleMatrix: "pk:matrix-toggle",
    toast: "pk:toast",
} as const;

export const openPalette = () => window.dispatchEvent(new CustomEvent(EVENTS.openPalette));

export const toggleMatrix = () => window.dispatchEvent(new CustomEvent(EVENTS.toggleMatrix));

export const toast = (message: string) =>
    window.dispatchEvent(new CustomEvent(EVENTS.toast, { detail: message }));

/** True when the user is typing into a field, so global shortcuts stay out of the way. */
export function isTypingTarget(target: EventTarget | null) {
    const el = target as HTMLElement | null;
    if (!el) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}
