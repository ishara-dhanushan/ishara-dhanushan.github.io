// src/app/page.tsx
import type { Metadata } from "next";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofSection } from "@/components/sections/ProofSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { MediumPostsSection } from "@/components/sections/MediumPostsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const title = "Ishara Dhanushan | Software Engineer & Full-Stack Developer";

const description =
  "Ishara Dhanushan's software engineering portfolio, featuring full-stack applications, REST APIs, backend systems, mobile projects, and AI-assisted CI/CD research.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />

      <main>
        <HeroSection />
        <ProofSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <TechStackSection />
        <CapabilitiesSection />
        <CredentialsSection />
        <MediumPostsSection />
        <ContactSection />
      </main>
    </>
  );
}
