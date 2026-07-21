import React from "react";
import { cn } from "./utils";

type BadgeVariant = "success" | "warning" | "info" | "neutral";

const variants: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/14 text-emerald-700 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-300",
  warning: "bg-amber-500/14 text-amber-700 ring-1 ring-inset ring-amber-500/20 dark:text-amber-300",
  info: "bg-violet-500/14 text-violet-700 ring-1 ring-inset ring-violet-500/20 dark:text-violet-300",
  neutral: "bg-muted text-mutedForeground"
};

export const Badge: React.FC<React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }> = ({
  className,
  variant = "neutral",
  ...props
}) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
      variants[variant],
      className
    )}
    {...props}
  />
);
