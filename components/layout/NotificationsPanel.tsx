"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, BellRing, Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import type { CareerNotification } from "@/types/career";

export function NotificationsPanel({
  notifications,
  onMarkRead,
}: {
  notifications: CareerNotification[];
  onMarkRead: (id: string) => void;
}) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-1.5">
          <BellRing className="h-4 w-4 text-[#00A6D6]" />
          Smart Career Alerts
        </p>
        <Badge variant="neutral">{unread} unread</Badge>
      </div>

      {notifications.length === 0 ? (
        <p className="text-xs text-[#A7B0BE] py-3">
          No pending alerts. Your career pipeline is clear.
        </p>
      ) : (
        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={cn(
                "rounded-xl border p-3 text-xs space-y-2 transition-colors",
                n.read
                  ? "border-white/[0.06] bg-[#050505] text-[#6B7280]"
                  : "border-[#007BA7]/40 bg-[#111111] text-[#F8FAFC]"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {n.priority === "high" ? (
                    <AlertCircle className="h-3.5 w-3.5 text-[#FF2D75] shrink-0" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[#00A6D6] shrink-0" />
                  )}
                  <p className="font-semibold text-[#F8FAFC]">{n.title}</p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(n.id)}
                    aria-label={`Mark ${n.title} as read`}
                    className="inline-flex items-center gap-0.5 text-[10px] text-[#00A6D6] hover:underline shrink-0 cursor-pointer"
                  >
                    <Check className="h-3 w-3" />
                    Read
                  </button>
                )}
              </div>
              <p className="text-[#A7B0BE] leading-relaxed">{n.description}</p>
              <div className="flex items-center justify-between pt-0.5">
                <Badge
                  variant={n.priority === "high" ? "rose" : "neutral"}
                  className="text-[10px] uppercase"
                >
                  {n.priority}
                </Badge>
                <Link href={n.actionRoute}>
                  <Button size="sm" variant="cyan">
                    {n.actionLabel}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
