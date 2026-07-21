import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { ChartCard } from "../../components/charts/ChartCard";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";

const timeline = [
  { month: "May", visits: "14 visits", workouts: "8 workouts", highlight: "New PR: Bench Press", status: "Strong month" },
  { month: "April", visits: "11 visits", workouts: "7 workouts", highlight: "First 3-week streak", status: "Streak built" },
  { month: "March", visits: "9 visits", workouts: "5 workouts", highlight: "Started strength block", status: "Foundation" }
];

const ClientProgressPage: React.FC = () => {
  const weightData = [
    { label: "W1", value: 82 },
    { label: "W2", value: 81.4 },
    { label: "W3", value: 80.9 },
    { label: "W4", value: 80.2 },
    { label: "W5", value: 79.8 }
  ];

  const strengthData = [
    { label: "W1", value: 60 },
    { label: "W2", value: 65 },
    { label: "W3", value: 70 },
    { label: "W4", value: 72 },
    { label: "W5", value: 76 }
  ];

  return (
    <AppLayout title="Progress" subtitle="Your workout story over time" navItems={clientNav}>
      <div className="space-y-5">
        <Card className="bg-[#11150e] text-white">
          <p className="text-sm text-white/60">Demo fallback timeline</p>
          <h1 className="mt-2 text-3xl font-semibold">May is your strongest month yet.</h1>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <Metric label="Visits" value="14" />
            <Metric label="Workouts" value="8" />
            <Metric label="PRs" value="1" />
          </div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Weight" description="Weekly weight trend" data={weightData} />
          <ChartCard title="Strength" description="Main lift progress" data={strengthData} color="#8068f0" />
        </div>

        <Card>
          <CardTitle>Workout Progress Timeline</CardTitle>
          <CardDescription>Milestones designed for mobile scanning.</CardDescription>
          <div className="mt-5 space-y-4">
            {timeline.map((item, index) => (
              <div key={item.month} className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-primary" />
                {index < timeline.length - 1 ? <span className="absolute left-[5px] top-5 h-[calc(100%+0.75rem)] w-px bg-border" /> : null}
                <div className="rounded-2xl border border-border bg-muted/30 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xl font-semibold">{item.month}</p>
                      <p className="mt-1 text-sm text-mutedForeground">{item.visits} · {item.workouts}</p>
                    </div>
                    <Badge variant="success">{item.status}</Badge>
                  </div>
                  <p className="mt-3 font-semibold text-primary">{item.highlight}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

const Metric: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-2xl bg-white/10 p-3 text-center">
    <p className="text-3xl font-semibold leading-none text-primary">{value}</p>
    <p className="mt-1 text-xs text-white/60">{label}</p>
  </div>
);

export default ClientProgressPage;
