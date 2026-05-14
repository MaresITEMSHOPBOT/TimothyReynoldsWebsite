import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded text-[0.65rem] uppercase tracking-[0.2em] font-medium",
  {
    variants: {
      variant: {
        coral: "bg-coral text-bg",
        green: "bg-green text-cream",
        light: "bg-green-light/15 text-green-light border border-green-light/40",
        outline: "border border-line-strong text-cream-dim",
        cream: "bg-cream text-bg",
      },
      size: {
        sm: "px-2 py-1 text-[0.6rem]",
        md: "px-2.5 py-1.5",
      },
    },
    defaultVariants: { variant: "coral", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
