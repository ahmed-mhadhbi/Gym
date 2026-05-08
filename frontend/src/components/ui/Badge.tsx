import React from "react";
import { cn } from "./utils";

type BadgeVariant = "success" | "warning" | "info" | "neutral";

const variants: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/15 text-emerald-600",
  warning: "bg-amber-500/15 text-amber-600",
  info: "bg-sky-500/15 text-sky-600",
  neutral: "bg-muted text-mutedForeground"
};

export const Badge: React.FC<React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }> = ({
  className,
  variant = "neutral",
  ...props
}) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
      variants[variant],
      className
    )}
    {...props}
  />
);
