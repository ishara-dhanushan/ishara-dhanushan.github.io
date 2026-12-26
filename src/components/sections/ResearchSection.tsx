// src/components/sections/ResearchSection.tsx
import { ArrowRight } from "lucide-react";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { CaseStudyMetric } from "@/components/case-study/CaseStudyMetric";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { research } from "@/data/research";

export function ResearchSection() {
  const projects = [research.cloudTune, research.cloudHeal];

  return (
    <section
      id="research"
      className="mx-auto max-w-300 scroll-mt-16 px-6 py-20"
    >
      <SectionHeading
        eyebrow="Research"
        title="AI-assisted CI/CD engineering"
        description="Undergraduate research at the University of Kelaniya, where I worked as Research Lead on workflow optimization, automated repair and empirical evaluation."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {research.metrics.map((metric, index) => (
          <ScrollReveal
            key={metric.label}
            delay={index * 0.04}
            className="h-full"
          >
            <CaseStudyMetric {...metric} />
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.name}
            delay={index * 0.06}
            className="h-full"
          >
            <CaseStudyCard
              eyebrow={project.name}
              title={project.title}
              className="h-full"
            >
              <p>{project.summary}</p>
              <p className="mt-4 text-foreground">{project.contribution}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </CaseStudyCard>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-8">
        <ButtonLink href="/research">
          View research case study
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </ScrollReveal>
    </section>
  );
}
