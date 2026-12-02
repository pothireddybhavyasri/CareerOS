import type { Metadata } from "next";
import { RoadmapWorkspace } from "@/components/roadmap/RoadmapWorkspace";

export const metadata: Metadata = {
  title: "Career Roadmap",
  description:
    "Interactive milestone career roadmap connected to your skills, learning resources, projects, and interviews.",
};

export default function RoadmapPage() {
  return <RoadmapWorkspace />;
}
