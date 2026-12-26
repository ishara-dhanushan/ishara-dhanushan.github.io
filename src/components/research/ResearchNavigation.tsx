// src/components/research/ResearchNavigation.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { scrollToSection } from "@/utils/scrollToSection";

export function ResearchPageTop() {
  // Start a newly opened case study at its hero, rather than retaining the
  // scroll position of the homepage research section.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}

export function ResearchBackLink() {
  const router = useRouter();

  return (
    <Link
      href="/#research"
      onClick={(event) => {
        // Preserve opening the link in another tab and other modified clicks.
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        // Reuse the portfolio's pending-section navigation across routes.
        scrollToSection("research", router);
      }}
      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Back to research overview
    </Link>
  );
}
