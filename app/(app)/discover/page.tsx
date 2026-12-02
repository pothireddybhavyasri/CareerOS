import type { Metadata } from "next";
import { DiscoverWorkspace } from "@/components/discover/DiscoverWorkspace";

export const metadata: Metadata = {
  title: "Career Discovery",
  description:
    "Discover high-fit career tracks, inspect skill matches and gaps, and orient your CareerOS.",
};

export default function DiscoverPage() {
  return <DiscoverWorkspace />;
}
