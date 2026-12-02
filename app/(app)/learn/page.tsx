import type { Metadata } from "next";
import { LearningWorkspace } from "@/components/learning/LearningWorkspace";

export const metadata: Metadata = {
  title: "Learn & Upskill",
  description:
    "Bridge skill gaps with targeted learning paths and track completed resources.",
};

export default function LearnPage() {
  return <LearningWorkspace />;
}
