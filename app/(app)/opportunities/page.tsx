import type { Metadata } from "next";
import { OpportunitiesWithAI } from "@/components/opportunities/OpportunitiesWithAI";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Explore matched internships, jobs, hackathons, competitions, scholarships, and events with AI prep plans.",
};

export default function OpportunitiesPage() {
  return <OpportunitiesWithAI />;
}
