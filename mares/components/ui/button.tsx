"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium uppercase tracking-[0.22em] transition-all disabled:pointer-events-none disabled:opacity-50 cursor-pointer rounded-full",
  {
    variants: {
      variant: {
        primary:
          "bg-cream text-bg hover:bg-coral hover:text-cream hover:-translate-y-0.5 hover:shadow-[var(--shadow-coral)]",
        secondary:
          "bg-transparent text-cream border border-cream hover:bg-cream hover:text-bg",
        outline:
          "bg-transparent text-cream border border-line-strong hover:border-cream",
        ghost:
          "bg-transparent text-cream-dim hover:text-cream-dim hover:bg-bg-soft",
        coral:
          "bg-coral text-cream hover:bg-coral/90 hover:-translate-y-0.5 hover:shadow-[var(--shadow-coral)]",
        link: "bg-transparent text-cream underline-offset-4 hover:underline tracking-normal normal-case rounded-none px-0",
      },
      size: {
        sm: "h-9 px-4 text-[0.7rem]",
        md: "h-11 px-5 text-[0.72rem]",
        lg: "h-14 px-9 text-[0.78rem]",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
