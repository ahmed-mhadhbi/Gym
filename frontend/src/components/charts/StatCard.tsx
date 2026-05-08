import React from "react";
import { Card } from "../ui/Card";
import { cn } from "../ui/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  accent?: "primary" | "secondary" | "accent";
}

const accentStyles = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-emerald-500"
};

export const StatCard: React.FC<StatCardProps> = ({ label, value, delta, accent = "primary" }) => (
  <Card className="card-glow min-h-[132px]">
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mutedForeground">{label}</p>
    <div className="mt-3 flex items-end justify-between gap-3">
      <h3 className={cn("text-3xl font-semibold leading-none sm:text-4xl", accentStyles[accent])}>{value}</h3>
      {delta && <span className="text-xs text-mutedForeground">{delta}</span>}
    </div>
  </Card>
);
