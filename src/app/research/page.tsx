// src/app/research/page.tsx
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { CaseStudyFlow } from "@/components/case-study/CaseStudyFlow";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudyMetric } from "@/components/case-study/CaseStudyMetric";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import {
  ResearchBackLink,
  ResearchPageTop,
} from "@/components/research/ResearchNavigation";
import { ButtonAnchor } from "@/components/ui/ButtonAnchor";
import { Tag } from "@/components/ui/Tag";
import { research } from "@/data/research";

const title = "Undergraduate Research";
const description =
  "Ishara Dhanushan's research contributions to CloudTune and CloudHeal: repository-aware CI optimization, A/B/C evaluation, LoRA model evaluation, and reproducible AI-assisted software engineering research.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research" },
  openGraph: { title, description, url: "/research", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

const { cloudTune, cloudHeal } = research;

export default function ResearchPage() {
  return (
    <main>
      <ResearchPageTop />
      <CaseStudyHero
        eyebrow="Undergraduate research · AI in Software Engineering"
        title="AI-assisted CI/CD engineering"
        description={research.summary}
        role={research.role}
        scope={research.scope}
        status={research.status}
        stack={["Python", "GitHub Actions", "LLMs", "RAG", "LoRA", "CodeBLEU"]}
        links={{ github: cloudTune.repository }}
        focus={[
          "Developed the CloudTune A/B/C evaluation system.",
          "Explored 25 CI optimization patterns during development; the final study used 16 literature-derived patterns.",
          "Developed CloudHeal model-comparison and evaluation tooling.",
          "Coordinated research planning, experiments and thesis preparation.",
        ]}
      />

      <CaseStudySection
        number="Research context"
        title="From automated repair to measurable CI optimization"
        description={`${research.period} · Four-member undergraduate research team, B.Sc. (Hons.) Software Engineering.`}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <CaseStudyCard eyebrow="Initial direction" title={cloudHeal.name}>
            We explored how an LLM-agent framework could detect CI/CD failures,
            identify their root causes and propose workflow repairs. My early
            focus was research-gap identification, integration requirements, and
            the empirical evaluation of repair models.
          </CaseStudyCard>

          <CaseStudyCard eyebrow="Primary research" title={cloudTune.name}>
            During CloudHeal&apos;s development, the publication of GHA-Repair
            in 2026 introduced workflow repair and verification capabilities
            that overlapped with our proposed approach, reducing its anticipated
            research novelty. The scope of fully implementing and evaluating
            CloudHeal within the remaining research period was also a
            consideration. We therefore redirected our research towards
            repository-aware CI workflow optimization using RAG and LLMs,
            leading to the development of CloudTune.
          </CaseStudyCard>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {research.metrics.map((metric) => (
            <CaseStudyMetric key={metric.label} {...metric} />
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          These figures describe the held-out dataset, my assignment and the
          final literature-derived pattern set. Repository counts do not
          represent successful or faster workflows; timing comparisons use the
          retained complete paired subset.
        </p>
      </CaseStudySection>

      <CaseStudySection
        number="CloudTune · Methodology"
        title="Repository-aware CI workflow optimization"
        description="The research asks whether retrieving relevant CI optimization knowledge before generating workflow changes can reduce actual execution time while preserving required CI behavior."
      >
        <div className="flex flex-wrap gap-2">
          {cloudTune.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
          Three-arm comparison
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          One fixed repository version supplies the baseline and both candidate
          workflows. Admitted arms run under a shared measurement protocol.
        </p>

        <div className="mt-5 grid gap-6 md:grid-cols-3">
          <CaseStudyCard eyebrow="Arm A" title="Original workflow">
            The unchanged workflow establishes the baseline execution time.
          </CaseStudyCard>
          <CaseStudyCard eyebrow="Arm B" title="CI-Cost">
            An existing optimizer provides a comparison against an alternative
            approach.
          </CaseStudyCard>
          <CaseStudyCard eyebrow="Arm C" title="RAG + LLM">
            Repository context and retrieved optimization evidence guide
            generation of a proposed workflow.
          </CaseStudyCard>
        </div>

        <h3 className="mt-10 font-heading text-lg font-semibold text-foreground">
          Evaluation workflow
        </h3>
        <div className="mt-5">
          <CaseStudyFlow
            items={[
              {
                label: "Prepare the repository",
                detail:
                  "Pin the source version, inspect the workflow and prepare isolated GitHub forks for controlled execution.",
              },
              {
                label: "Generate comparison candidates",
                detail:
                  "Produce CI-Cost and RAG + LLM candidates while retaining the original workflow as the baseline.",
              },
              {
                label: "Apply admission and validation checks",
                detail:
                  "Check workflow syntax, required behavior, known unsafe changes and evidence before admitting candidates; record rejected or inconclusive cases.",
              },
              {
                label: "Run GitHub Actions trials",
                detail:
                  "Configure three repetitions per admitted arm and separate runner queue delays from execution-time measurements.",
              },
              {
                label: "Archive and compare results",
                detail:
                  "Preserve configurations, workflow differences, validation decisions, run outcomes and comparable timing results for later analysis.",
              },
            ]}
          />
        </div>
      </CaseStudySection>

      <CaseStudySection
        number="CloudTune · My contributions"
        title="Building and running the evaluation infrastructure"
        description="My work focused on turning a research comparison into an executable, reproducible experiment rather than simply generating optimized YAML."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <CaseStudyCard title="End-to-end A/B/C evaluation pipeline">
            Developed repository preparation, GitHub-hosted execution, candidate
            orchestration, result export and comparative reporting. Integrated
            the existing RAG infrastructure and CI-Cost implementation into the
            three-arm protocol.
          </CaseStudyCard>
          <CaseStudyCard title="Reproducible large-scale experiments">
            Prepared deterministic assignments for 4,000 repositories across
            four members, verified dataset integrity, organized results by
            batch, and added range selection, resume and failed-only reruns.
          </CaseStudyCard>
          <CaseStudyCard title="Repository-aware RAG generation">
            Integrated BGE-M3 retrieval, frozen corpus verification and
            repository-context collection into Arm C. Added evidence provenance,
            immutable generation artifacts and safe abstention when a suitable
            candidate could not be produced.
          </CaseStudyCard>
          <CaseStudyCard title="Validation and safety gates">
            Strengthened shared candidate validation, dependency and cache-key
            checks, offline preflight and evidence retention. The pipeline can
            prevent rejected or inconclusive candidates from executing, but
            these checks are not a proof of functional equivalence.
          </CaseStudyCard>
          <CaseStudyCard title="Pattern exploration and evaluation reliability">
            Expanded development coverage to 25 optimization patterns, with
            applicability checks, controlled scenarios and regression tests. The
            final study used 16 literature-derived patterns in its RAG corpus.
            Addressed GitHub API response failures, workflow trigger issues,
            OpenRouter failures and CUDA recovery.
          </CaseStudyCard>
          <CaseStudyCard title="Experiment execution and analysis">
            Ran and monitored my assigned Member 01 batch of 1,000 repositories,
            preserving successful, failed, blocked and incomplete outcomes. I
            also prepared a preliminary paired analysis of the first 160
            repositories using bootstrap confidence intervals.
          </CaseStudyCard>
        </div>

        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          The team processed the evaluation assignments across all four
          repository batches, recording completed, failed, rejected and
          no-change outcomes. Timing comparisons used the retained complete
          paired subset. The combined results and thesis statistics were
          prepared collaboratively, with Ramitha contributing the consolidated
          summary and statistical calculations. The detailed experimental
          results and workflow execution-time savings are not included in the
          public repository, which provides access to the research
          implementation and evaluation framework only.
        </p>

        <div className="mt-6">
          <ButtonAnchor
            href={cloudTune.repository}
            variant="secondary"
            external
          >
            View CloudTune repository
            <ArrowUpRight size={16} aria-hidden="true" />
          </ButtonAnchor>
        </div>
      </CaseStudySection>

      <CaseStudySection
        number="CloudHeal · Model evaluation"
        title="Evaluating LLMs for automated CI/CD repair"
        description="The earlier CloudHeal study explored repair-oriented LLM agents and assessed whether adapting a code model could improve generated repair outputs."
      >
        <div className="flex flex-wrap gap-2">
          {cloudHeal.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="mt-6">
          <CaseStudyFlow
            items={[
              {
                label: "Prepare repair examples",
                detail:
                  "Collaborate on aligning input code, commit messages, reference repairs and evaluation examples.",
              },
              {
                label: "Compare model variants",
                detail:
                  "Generate candidate repairs with Qwen2.5-Coder-7B-Instruct and the CloudHeal LoRA adapter under a controlled evaluation script.",
              },
              {
                label: "Extract and score repair outputs",
                detail:
                  "Extract generated repairs and compare unified diffs with human references using CodeBLEU and separate pass@k reporting.",
              },
              {
                label: "Repeat and review experiments",
                detail:
                  "Repeat trials with team members, analyze differences and revalidate reported results before the intermediate milestone.",
              },
            ]}
          />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <CaseStudyCard title="My model-evaluation work">
            Developed the Python base-versus-fine-tuned evaluation script,
            including deterministic generation, repair extraction, CodeBLEU
            scoring and sample-level comparison. Collaborated with the team to
            align Python samples from the JetBrains Research diff-xyz test
            split.
          </CaseStudyCard>
          <CaseStudyCard title="Metric selection and interpretation">
            Researched evaluation methods, standardized pass@k and CodeBLEU
            reporting, documented their provenance, and kept syntax success
            diagnostic rather than mixing it into a custom combined score.
            Similarity scores and test-less pass@k do not establish functional
            repair correctness.
          </CaseStudyCard>
          <CaseStudyCard title="Framework design and planning">
            Researched GitHub integration with a teammate, contributed to
            requirements and architecture discussions, and prepared core
            implementation tickets for detection, root cause analysis,
            generation, validation, refinement and audit output.
          </CaseStudyCard>
          <CaseStudyCard title="Repeated evaluation and reporting">
            Worked with teammates on repeated model evaluation, refined
            unified-diff comparison, interpreted trial results, revalidated
            inconsistencies and contributed to the preliminary results and
            limitations in the intermediate research report.
          </CaseStudyCard>
        </div>

        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          CloudHeal&apos;s end-to-end repair integration was not completed
          during the later research period. The work informed our transition to
          CloudTune and remains an earlier investigation within the thesis.
        </p>

        <div className="mt-6">
          <ButtonAnchor
            href={cloudHeal.repository}
            variant="secondary"
            external
          >
            View CloudHeal repository
            <ArrowUpRight size={16} aria-hidden="true" />
          </ButtonAnchor>
        </div>
      </CaseStudySection>

      <CaseStudySection
        number="Research leadership"
        title="Supporting the research beyond implementation"
        description="As Research Lead, I contributed throughout the project lifecycle, from identifying the research problem through evaluation and thesis drafting."
      >
        <CaseStudyFlow
          items={[
            {
              label: "March · Research direction and literature review",
              detail:
                "Reviewed nine papers, documented candidate gaps, coordinated research discussions and helped narrow the topic from AI in software engineering to CI/CD.",
            },
            {
              label: "April–May · Proposal and architecture",
              detail:
                "Contributed to the methodology, literature review, project timeline and proposal slides. Presented the problem, research gaps and objectives, and participated in architecture reviews.",
            },
            {
              label: "May–July · CloudHeal evaluation",
              detail:
                "Researched GitHub integration, model evaluation metrics and experimental methodology, implemented model-comparison tooling and collaborated on repeated evaluation.",
            },
            {
              label:
                "July–September · Research writing and intermediate milestone",
              detail:
                "Reviewed the group manuscript, converted the intermediate report from Word to the SETU LaTeX template, revalidated results and prepared the initial presentation draft.",
            },
            {
              label: "September–November · Research refinement and CloudTune",
              detail:
                "Contributed to core framework planning, reassessed CloudHeal's research novelty and scope following the publication of GHA-Repair, ran optimization-pattern experiments and developed the comparative CloudTune evaluation pipeline.",
            },
            {
              label: "November–December · Evaluation and thesis",
              detail:
                "Completed my assigned repository evaluation work, prepared the initial final-thesis template and drafted its main sections for collaborative review and refinement.",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        number="Research outputs"
        title="Documenting and communicating the findings"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <CaseStudyCard
            eyebrow="Manuscript submission"
            title="LoRA fine-tuning for automated CI/CD pipeline repair"
          >
            The team submitted a full paper titled &quot;LoRA Fine-Tuning for
            Automated CI/CD Pipeline Repair: A Multi-Trial CodeBLEU
            Evaluation.&quot; I contributed to checking the results,
            methodology, limitations and final manuscript. Submission does not
            imply publication or acceptance.
          </CaseStudyCard>
          <CaseStudyCard
            eyebrow="Final undergraduate thesis"
            title="CloudHeal and CloudTune"
          >
            The thesis brings together the earlier repair-model evaluation and
            the subsequent repository-aware CI optimization study. I prepared
            the initial template structure and draft sections; the team reviewed
            and improved the document together. Final review and submission
            remain pending at the latest reporting milestone.
          </CaseStudyCard>
        </div>
      </CaseStudySection>

      <div className="mx-auto max-w-300 px-6 pb-20">
        <ResearchBackLink />
      </div>
    </main>
  );
}
