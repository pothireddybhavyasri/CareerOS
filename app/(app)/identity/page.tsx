import type { Metadata } from "next";
import { IdentityWithAI } from "@/components/identity/IdentityOptimizer";

export const metadata: Metadata = {
  title: "Professional Identity",
  description:
    "Optimize your headline, resume summary, LinkedIn bio, and Identity Strength score with AI.",
};

export default function IdentityPage() {
  return <IdentityWithAI />;
}
