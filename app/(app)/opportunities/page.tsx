import type { Metadata } from "next";
import { OpportunitiesWorkspace } from "@/components/opportunities/OpportunitiesWorkspace";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Explore demo internships, jobs, hackathons, competitions, scholarships, and events matched to your CareerOS profile.",
};

export default function OpportunitiesPage() {
  return <OpportunitiesWorkspace />;
}
