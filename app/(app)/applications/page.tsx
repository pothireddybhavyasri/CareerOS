import type { Metadata } from "next";
import { ApplicationsTracker } from "@/components/applications/ApplicationsTracker";

export const metadata: Metadata = {
  title: "Applications Tracker",
  description:
    "Kanban-style internship and job tracker connected to your resume versions, ATS scores, and AI next actions.",
};

export default function ApplicationsPage() {
  return <ApplicationsTracker />;
}
