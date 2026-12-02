"use client";

import * as React from "react";
import { Sparkles, AlertTriangle, RefreshCw, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";

export function AIAnalysisState({
  message = "Analyzing your career profile...",
  subtext = "Inspecting skills, roadmap progress, projects, and active targets.",
  className,
}: {
  message?: string;
  subtext?: string;
  className?: string;
}) {
  return (
    <Card className={cn("border-indigo-500/30 bg-[#0d142b]/90", className)}>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-cyan-300">
          <Sparkles className="h-5 w-5 animate-pulse" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-medium text-slate-100">{message}</p>
          <p className="text-xs text-slate-400">{subtext}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function ModuleEmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="border-dashed border-slate-700/80 bg-[#080d1c]/70">
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#0f162d] text-slate-400">
          {icon ?? <Inbox className="h-5 w-5" aria-hidden="true" />}
        </div>
        <h3 className="text-base font-semibold text-slate-100">{title}</h3>
        <p className="mt-1.5 max-w-md text-sm text-slate-400">{description}</p>
        {actionLabel && onAction && (
          <Button onClick={onAction} className="mt-5" size="sm">
            {actionLabel}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function ModuleErrorState({
  title = "Unable to complete request",
  message = "Something interrupted this operation. Your saved CareerOS state is safe.",
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <Card className="border-rose-500/30 bg-rose-950/15">
      <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-rose-200">{title}</p>
            <p className="mt-0.5 text-xs text-rose-300/80">{message}</p>
          </div>
        </div>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="shrink-0">
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function ModuleLoadingSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading module">
      {Array.from({ length: cards }).map((_, i) => (
        <Card key={i} className="p-5 space-y-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-16 w-full" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        </Card>
      ))}
    </div>
  );
}
