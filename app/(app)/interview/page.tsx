import type { Metadata } from "next";
import { InterviewWorkspace } from "@/components/interview/InterviewWorkspace";

export const metadata: Metadata = {
  title: "Interview Preparation",
  description:
    "Interactive AI interview simulator grounded in your target role, skills, projects, and target companies.",
};

export default function InterviewPage() {
  return <InterviewWorkspace />;
}
