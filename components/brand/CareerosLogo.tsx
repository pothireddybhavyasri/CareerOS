"use client";

import * as React from "react";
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
    size === "sm"
      ? "h-8 w-8 rounded-xl"
      : size === "lg"
      ? "h-11 w-11 rounded-xl"
      : "h-9 w-9 rounded-xl";
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center border border-[#007BA7]/60 bg-[#0A0A0A] shadow-sm",
          iconBox
        )}
      >
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          {/* Orbit / career trajectory ring */}
          <circle
            cx="14"
            cy="14"
            r="9.5"
            stroke="#007BA7"
            strokeWidth="1.6"
            strokeDasharray="44 16"
          />
          {/* Connected node paths */}
          <path
            d="M8.5 18.5L14 14L19.5 9.5"
            stroke="#00A6D6"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="18.5" r="2.1" fill="#00A6D6" />
          <circle cx="14" cy="14" r="2.3" fill="#F8FAFC" />
          {/* Neon Rose target beacon */}
          <circle cx="19.5" cy="9.5" r="2.4" fill="#FF2D75" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={cn("font-bold tracking-tight text-[#F8FAFC]", textSize)}>
          Career<span className="text-[#00A6D6]">OS</span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A7B0BE]">
            AI-Powered Career OS
          </span>
        )}
      </div>
    </div>
  );
}
