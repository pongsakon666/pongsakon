import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactView } from "@/components/contact/ContactView";
import { s } from "@/data/strings";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Pongsakon Chunchamfa — available for full-time roles and freelance projects, based in Bangkok, Thailand.",
    alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    return (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <PageHeader path="/contact" title={s.contact.title} lead={s.contact.lead} />
            <ContactView />
        </div>
    );
}
