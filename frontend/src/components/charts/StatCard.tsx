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
  <Card className="card-glow">
    <p className="text-xs uppercase tracking-[0.2em] text-mutedForeground">{label}</p>
    <div className="mt-3 flex items-end justify-between">
      <h3 className={cn("text-3xl font-semibold", accentStyles[accent])}>{value}</h3>
      {delta && <span className="text-xs text-mutedForeground">{delta}</span>}
    </div>
  </Card>
);
