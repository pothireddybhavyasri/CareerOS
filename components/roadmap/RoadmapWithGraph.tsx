"use client";

import dynamic from "next/dynamic";
import { RoadmapWorkspace } from "@/components/roadmap/RoadmapWorkspace";
import { Skeleton } from "@/components/ui/progress";

const CareerGraph = dynamic(
  () => import("@/components/graph/CareerGraph").then((m) => m.CareerGraph),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[360px] w-full rounded-2xl" />,
  }
);

export function RoadmapWithGraph() {
  return <RoadmapWorkspace careerGraphSlot={<CareerGraph />} />;
}
