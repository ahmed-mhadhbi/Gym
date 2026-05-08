import React from "react";
import { cn } from "./utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const styles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primaryForeground hover:opacity-90",
  secondary: "bg-secondary text-secondaryForeground hover:opacity-90",
  ghost: "bg-transparent hover:bg-muted",
  outline: "border border-border bg-transparent hover:bg-muted"
};

export const Button: React.FC<ButtonProps> = ({ variant = "primary", className, ...props }) => (
  <button
    className={cn(
      "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      styles[variant],
      className
    )}
    {...props}
  />
);
