"use client";

import * as React from "react";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface CareerosLogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
}

export function CareerosLogo({
  className,
  showSubtitle = false,
  size = "md",
}: CareerosLogoProps) {
  const iconBox =
    size === "sm" ? "h-8 w-8 rounded-lg" : size === "lg" ? "h-11 w-11 rounded-xl" : "h-9 w-9 rounded-xl";
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 p-[1px] shadow-md shadow-indigo-500/20",
          iconBox
        )}
      >
        <div className="flex h-full w-full items-center justify-center rounded-[inherit] bg-[#070b18]">
          <Compass className="h-4 w-4 text-cyan-300" aria-hidden="true" />
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className={cn("font-bold tracking-tight text-white", textSize)}>
          Career<span className="text-cyan-400">OS</span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
            AI Career System
          </span>
        )}
      </div>
    </div>
  );
}
