import React from "react";
import { cn } from "./utils";

interface SwitchProps {
  checked: boolean;
  onChange: (value: boolean) => void;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className={cn(
      "relative inline-flex h-6 w-11 items-center rounded-full transition",
      checked ? "bg-primary" : "bg-muted"
    )}
  >
    <span
      className={cn(
        "inline-block h-5 w-5 transform rounded-full bg-white shadow transition",
        checked ? "translate-x-5" : "translate-x-1"
      )}
    />
  </button>
);
