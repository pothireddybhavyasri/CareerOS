"use client";

import * as React from "react";
import { Sparkles, AlertTriangle, RefreshCw, Inbox, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";

export function AIAnalysisState({
  message = "Analyzing your CareerOS...",
  subtext = "Connecting your roadmap, skills and opportunities...",
  stage = "thinking",
  className,
}: {
  message?: string;
  subtext?: string;
  stage?: "thinking" | "processing" | "completed";
  className?: string;
}) {
  return (
    <Card
      role="status"
      aria-live="polite"
      className={cn(
        "border-[#007BA7]/45 bg-[#0A0A0A]",
        className
      )}
    >
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={cn(
            "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
            stage === "completed"
              ? "border-[#00A6D6]/50 bg-[#007BA7]/20 text-[#00A6D6]"
              : "border-[#FF2D75]/40 bg-[#FF2D75]/10 text-[#FF4F8B]"
          )}
        >
          {stage === "completed" ? (
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Sparkles className="h-5 w-5 animate-pulse" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-medium text-[#F8FAFC]">{message}</p>
          <p className="text-xs text-[#A7B0BE]">{subtext}</p>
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
    <Card className="border-dashed border-white/15 bg-[#0A0A0A]">
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#111111] text-[#00A6D6]">
          {icon ?? <Inbox className="h-5 w-5" aria-hidden="true" />}
        </div>
        <h3 className="text-base font-semibold text-[#F8FAFC]">{title}</h3>
        <p className="mt-1.5 max-w-md text-sm text-[#A7B0BE]">{description}</p>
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
    <Card role="alert" className="border-red-500/35 bg-[#111111]">
      <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-red-200">{title}</p>
            <p className="mt-0.5 text-xs text-[#A7B0BE]">{message}</p>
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
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading module"
    >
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
