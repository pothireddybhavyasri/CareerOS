import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#007BA7]/45 bg-[#007BA7]/15 text-[#00A6D6]",
        violet: "border-[#FF2D75]/40 bg-[#FF2D75]/12 text-[#FF4F8B]",
        rose: "border-[#FF2D75]/45 bg-[#FF2D75]/15 text-[#FF4F8B]",
        cyan: "border-[#00A6D6]/45 bg-[#007BA7]/20 text-[#00A6D6]",
        success: "border-[#00A6D6]/45 bg-[#007BA7]/15 text-[#7DD3FC]",
        warning: "border-[#FF2D75]/40 bg-[#FF2D75]/12 text-[#FF4F8B]",
        danger: "border-[#FF2D75]/55 bg-[#FF2D75]/18 text-[#FF4F8B]",
        neutral: "border-white/10 bg-[#111111] text-[#A7B0BE]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
