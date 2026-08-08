import { Hero } from "@/components/home/Hero";
import { AboutBlock } from "@/components/home/AboutBlock";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
    return (
        <>
            <Hero />
            <AboutBlock />
            <FeaturedProjects />
            <ContactCTA />
        </>
    );
}
