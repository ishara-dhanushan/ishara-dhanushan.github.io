// src/app/research/opengraph-image.tsx
import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const dynamic = "force-static";
export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "AI-assisted CI/CD engineering research by Ishara Dhanushan";

export default function Image() {
  return renderOgImage(
    "Undergraduate Research",
    "AI-assisted CI/CD engineering",
    ["CloudTune", "CloudHeal", "RAG", "GitHub Actions"]
  );
}
