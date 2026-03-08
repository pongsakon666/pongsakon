"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/lib/language-context";

export default function Home() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <ContactForm />

      <footer className="py-12 border-t border-border text-center text-muted-foreground">
        <div className="container mx-auto px-6">
          <p>© {new Date().getFullYear()} Pongsakon Chunchamfa. {t("footer_rights")}</p>
        </div>
      </footer>
    </main>
  );
}

