import type { Metadata } from "next";
import { BuildWithAI } from "@/components/projects/ProjectIntelligencePanel";

export const metadata: Metadata = {
  title: "Build & Showcase",
  description:
    "Analyze engineering projects with AI, generate resume bullets and READMEs, and ship stronger builds.",
};

export default function BuildPage() {
  return <BuildWithAI />;
}
