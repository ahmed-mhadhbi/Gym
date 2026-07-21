import React from "react";
import { cn } from "./utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const styles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primaryForeground shadow-[0_10px_24px_-14px_hsl(var(--primary))] hover:-translate-y-0.5 hover:brightness-95",
  secondary: "bg-secondary text-secondaryForeground shadow-[0_10px_24px_-14px_hsl(var(--secondary))] hover:-translate-y-0.5 hover:brightness-95",
  ghost: "bg-transparent text-mutedForeground hover:bg-muted hover:text-foreground",
  outline: "border border-border bg-card/65 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card"
};

export const Button: React.FC<ButtonProps> = ({ variant = "primary", className, ...props }) => (
  <button
    className={cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none",
      styles[variant],
      className
    )}
    {...props}
  />
);
