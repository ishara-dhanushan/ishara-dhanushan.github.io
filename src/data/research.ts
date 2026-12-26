// src/data/research.ts
// Public portfolio content distilled from the individual progress reports and Git history.
// Keep experimental scope separate from successful outcomes and group work from individual work.

export const research = {
  period: "March – December 2026",
  role: "Research Lead",
  scope: "Undergraduate group research · University of Kelaniya",
  status: "Thesis in final review",
  summary:
    "My undergraduate research investigates how large language models can improve the reliability and efficiency of GitHub Actions workflows. I contributed to both experimental model evaluation and a reproducible, repository-aware CI optimization pipeline.",
  metrics: [
    {
      value: "4,000",
      label: "Repository evaluation dataset",
      detail: "Four assigned batches evaluated across the research team.",
    },
    {
      value: "1,000",
      label: "My assigned repository batch",
      detail: "Member 01 evaluation, monitoring and result collection.",
    },
    {
      value: "25",
      label: "CI optimization patterns",
      detail: "Pattern coverage in the expanded RAG evaluation.",
    },
  ],
  cloudTune: {
    name: "CloudTune",
    title: "Repository-aware CI workflow optimization",
    summary:
      "A retrieval-augmented generation (RAG) and LLM approach to reducing GitHub Actions workflow execution time while retaining required CI behavior.",
    contribution:
      "I developed the A/B/C evaluation pipeline, expanded RAG pattern coverage, hardened validation and recovery, and completed my assigned repository batch.",
    stack: [
      "Python",
      "GitHub Actions",
      "RAG",
      "BGE-M3",
      "OpenRouter",
      "CI-Cost",
    ],
    repository: "https://github.com/Rami2212/CloudTune-CI-Optimization",
  },
  cloudHeal: {
    name: "CloudHeal",
    title: "LLM-assisted CI/CD failure repair",
    summary:
      "An earlier research direction exploring an agentic framework for automated failure detection, root cause analysis, repair generation and configuration refactoring.",
    contribution:
      "I developed the base-versus-fine-tuned evaluation script, refined the evaluation metrics, contributed to repeated experiments and prepared core implementation tickets.",
    stack: ["Python", "Qwen2.5-Coder-7B", "LoRA", "CodeBLEU", "pass@k"],
    repository: "https://github.com/Rami2212/CloudHeal-CICD-Agentic-Framework",
  },
} as const;
