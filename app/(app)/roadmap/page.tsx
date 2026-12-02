import type { Metadata } from "next";
import { RoadmapWithGraph } from "@/components/roadmap/RoadmapWithGraph";

export const metadata: Metadata = {
  title: "Career Roadmap & Graph",
  description:
    "Interactive milestone career roadmap and live Career Graph connected to your skills, learning resources, projects, and interviews.",
};

export default function RoadmapPage() {
  return <RoadmapWithGraph />;
}
