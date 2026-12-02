"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#050814] flex items-center justify-center p-4">
      <Card className="max-w-md w-full border-rose-500/30 bg-[#0b1020]">
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-bold text-white">
              Something interrupted CareerOS
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your profile and progress are safe. Try reloading this view or returning to the Command Center.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5 pt-2">
            <Button onClick={reset} size="sm">
              <RefreshCw className="h-3.5 w-3.5" />
              Try Again
            </Button>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
