"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModuleErrorState } from "@/components/ui/state-views";

export default function WorkspaceError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-4 py-8">
      <ModuleErrorState
        title="Unable to render this CareerOS module"
        message="An unexpected error occurred while loading this view. No technical details were lost — retry or switch modules."
        onRetry={reset}
      />
      <Link href="/dashboard">
        <Button variant="secondary" size="sm">
          Return to Command Center
        </Button>
      </Link>
    </div>
  );
}
