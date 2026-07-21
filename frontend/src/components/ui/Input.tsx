import React from "react";
import { cn } from "./utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "min-h-12 w-full rounded-xl border border-border bg-background/75 px-3.5 py-2.5 text-sm transition placeholder:text-mutedForeground/65",
        "hover:border-mutedForeground/35 focus-visible:border-primary/60 focus-visible:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
        "disabled:cursor-not-allowed disabled:opacity-60 read-only:bg-muted/45",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
