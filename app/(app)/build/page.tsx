import type { Metadata } from "next";
import { BuildShowcaseWorkspace } from "@/components/projects/BuildShowcaseWorkspace";

export const metadata: Metadata = {
  title: "Build & Showcase",
  description:
    "Manage engineering projects, adopt role-aligned blueprints, and convert builds into portfolio proof.",
};

export default function BuildPage() {
  return <BuildShowcaseWorkspace />;
}
