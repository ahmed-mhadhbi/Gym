import React from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardDescription, CardTitle } from "../ui/Card";
import { cn } from "../ui/utils";
import { CrowdStatus } from "../../types/smartGym";

export const CrowdStatusBadge: React.FC<{ status?: CrowdStatus; className?: string }> = ({ status = "LOW", className }) => {
  const variant = status === "LOW" ? "success" : status === "MEDIUM" ? "info" : status === "BUSY" ? "warning" : "neutral";
  return (
    <Badge variant={variant} className={cn("whitespace-nowrap", className)}>
      {status.replace("_", " ")}
    </Badge>
  );
};

export const LoadingState: React.FC<{ label: string; compact?: boolean }> = ({ label, compact }) => (
  <div
    className={cn(
      "flex items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 text-sm text-mutedForeground",
      compact ? "min-h-20 p-4" : "min-h-36 p-6"
    )}
  >
    {label}
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="rounded-2xl border border-dashed border-border bg-muted/25 p-5 text-center">
    <h4 className="font-semibold">{title}</h4>
    <p className="mx-auto mt-1 max-w-sm text-sm text-mutedForeground">{description}</p>
    {actionLabel ? (
      <Button className="mt-4 w-full sm:w-auto" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : null}
  </div>
);

export const ProgressCard: React.FC<{
  title: string;
  value: string;
  description: string;
  progress: number;
  tone?: "primary" | "accent" | "secondary";
}> = ({ title, value, description, progress, tone = "primary" }) => {
  const color = tone === "accent" ? "bg-emerald-500" : tone === "secondary" ? "bg-sky-500" : "bg-primary";
  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mutedForeground">{title}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <h3 className="text-3xl font-semibold leading-none">{value}</h3>
        <span className="text-xs text-mutedForeground">{Math.round(progress)}%</span>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
      </div>
      <p className="mt-3 text-sm text-mutedForeground">{description}</p>
    </Card>
  );
};

export const SmartSuggestionCard: React.FC<{ title?: string; suggestion: string; action?: string }> = ({
  title = "Smart Suggestion",
  suggestion,
  action
}) => (
  <Card className="border-primary/30 bg-primary/10">
    <CardTitle>{title}</CardTitle>
    <CardDescription>Actionable insight from crowd and member intent signals.</CardDescription>
    <p className="mt-4 text-base font-semibold sm:text-lg">{suggestion}</p>
    {action ? <Button className="mt-4 w-full sm:w-auto">{action}</Button> : null}
  </Card>
);

export const statusBarClass = (status: CrowdStatus) => {
  if (status === "LOW") return "bg-emerald-500";
  if (status === "MEDIUM") return "bg-sky-500";
  if (status === "BUSY") return "bg-amber-500";
  return "bg-rose-500";
};

export const statusSoftClass = (status: CrowdStatus) => {
  if (status === "LOW") return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
  if (status === "MEDIUM") return "bg-sky-500/15 text-sky-700 dark:text-sky-300";
  if (status === "BUSY") return "bg-amber-500/20 text-amber-700 dark:text-amber-300";
  return "bg-rose-500/20 text-rose-700 dark:text-rose-300";
};
