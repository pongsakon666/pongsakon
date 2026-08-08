import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Sans_Thai, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/lib/language-context";
import { Backdrop } from "@/components/layout/Backdrop";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatusBar } from "@/components/layout/StatusBar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { PageTransition } from "@/components/layout/PageTransition";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { MatrixRain } from "@/components/layout/MatrixRain";
import { Toaster } from "@/components/layout/Toaster";
import { SITE_URL, profile } from "@/data/content";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({
    variable: "--font-jetbrains",
    subsets: ["latin"],
    display: "swap",
});

/** Latin mono has no Thai glyphs — this face backs every stack so tone marks survive. */
const plexThai = IBM_Plex_Sans_Thai({
    variable: "--font-thai",
    subsets: ["thai", "latin"],
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${profile.name.en} — ${profile.role.en}`,
        template: `%s · ${profile.codename}`,
    },
    description: profile.tagline.en,
    keywords: [
        "Pongsakon Chunchamfa",
        "Flutter developer",
        "Mobile developer Thailand",
        "Next.js developer",
        "Full-stack developer Bangkok",
        "นักพัฒนาแอปพลิเคชัน",
    ],
    authors: [{ name: profile.name.en, url: SITE_URL }],
    creator: profile.name.en,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: SITE_URL,
        siteName: profile.handle,
        title: `${profile.name.en} — ${profile.role.en}`,
        description: profile.tagline.en,
        locale: "en_US",
        alternateLocale: "th_TH",
    },
    twitter: {
        card: "summary_large_image",
        title: `${profile.name.en} — ${profile.role.en}`,
        description: profile.tagline.en,
    },
    robots: { index: true, follow: true },
    icons: { icon: "/favicon.png" },
};

export const viewport: Viewport = {
    themeColor: "#070b13",
    colorScheme: "dark",
};

const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name.en,
    alternateName: profile.name.th,
    jobTitle: profile.role.en,
    email: `mailto:${profile.email}`,
    url: SITE_URL,
    sameAs: [profile.github],
    address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${geist.variable} ${inter.variable} ${jetbrains.variable} ${plexThai.variable} font-sans antialiased`}
            >
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
                />

                <LanguageProvider>
                    <a
                        href="#content"
                        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-acid focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-void"
                    >
                        Skip to content
                    </a>

                    <Backdrop />
                    <ScrollProgress />
                    <Navbar />

                    <PageTransition>
                        <main id="content" className="pt-16">
                            {children}
                        </main>
                    </PageTransition>

                    <Footer />
                    <StatusBar />
                    <CommandPalette />
                    <MatrixRain />
                    <Toaster />

                    {/* clears the fixed status bar */}
                    <div aria-hidden className="hidden h-7 md:block" />
                </LanguageProvider>
            </body>
        </html>
    );
}
