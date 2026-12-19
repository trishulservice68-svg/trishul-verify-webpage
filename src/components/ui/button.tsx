import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-teal text-navy-950 shadow-[0_10px_30px_-10px_rgba(20,184,166,0.65)] hover:bg-[#2dd4bf] hover:shadow-[0_14px_34px_-10px_rgba(20,184,166,0.75)]",
        navy: "bg-navy text-white shadow-card hover:bg-navy-800",
        secondary:
          "border border-navy/15 bg-white text-navy shadow-sm hover:border-navy/30 hover:bg-mist",
        outline:
          "border border-navy/15 bg-transparent text-navy hover:border-teal/60 hover:bg-teal/5 hover:text-teal-700",
        outlineLight:
          "border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10",
        ghost: "text-navy hover:bg-navy/5",
        white: "bg-white text-navy shadow-card hover:bg-mist",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-5",
        lg: "h-[52px] px-7 text-[15px]",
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
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
