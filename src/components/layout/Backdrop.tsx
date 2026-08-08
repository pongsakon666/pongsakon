/** Static, non-interactive atmosphere. Server component — zero JS. */
export function Backdrop() {
    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            {/* engineering grid, faded at the edges */}
            <div className="absolute inset-0 bg-grid opacity-[0.55]" />

            {/* two slow colour fields so the page is never flat black */}
            <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-acid/[0.07] blur-[130px]" />
            <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-cyan/[0.05] blur-[120px]" />

            {/* CRT presence */}
            <div className="absolute inset-0 bg-scanlines opacity-40" />

            {/* vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--color-void)_100%)] opacity-70" />
        </div>
    );
}
