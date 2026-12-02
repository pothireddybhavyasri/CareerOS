import type { Metadata } from "next";
import { IdentityWorkspace } from "@/components/identity/IdentityWorkspace";

export const metadata: Metadata = {
  title: "Professional Identity",
  description:
    "Manage your professional headline, resume, LinkedIn bio, links, certifications, and Identity Strength score.",
};

export default function IdentityPage() {
  return <IdentityWorkspace />;
}
