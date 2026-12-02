import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.99] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#007BA7] text-white border border-[#00A6D6]/40 shadow-sm hover:bg-[#00A6D6] hover:border-[#00A6D6]",
        secondary:
          "bg-[#111111] text-[#F8FAFC] border border-white/10 hover:bg-[#181818] hover:border-[#007BA7]/60",
        outline:
          "border border-white/15 bg-transparent text-[#F8FAFC] hover:bg-[#111111] hover:border-[#00A6D6]/60",
        ghost:
          "text-[#A7B0BE] hover:bg-[#111111] hover:text-[#F8FAFC]",
        cyan:
          "bg-[#007BA7]/15 text-[#00A6D6] border border-[#007BA7]/45 hover:bg-[#007BA7]/25 hover:text-white",
        rose:
          "bg-[#FF2D75]/15 text-[#FF4F8B] border border-[#FF2D75]/45 hover:bg-[#FF2D75]/25 hover:text-white",
        danger:
          "bg-red-500/15 text-red-300 border border-red-500/35 hover:bg-red-500/25",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-lg",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-sm font-semibold",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
