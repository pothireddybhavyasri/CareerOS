import type { Metadata } from "next";
import { LearnWithAI } from "@/components/learning/AILearningCoachPanel";

export const metadata: Metadata = {
  title: "Learn & Upskill",
  description:
    "Bridge skill gaps with personalized AI study plans and targeted learning paths.",
};

export default function LearnPage() {
  return <LearnWithAI />;
}
