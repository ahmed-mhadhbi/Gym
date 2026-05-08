import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";

const ClientWorkoutsPage: React.FC = () => {
  const workouts = [
    { name: "Full Body Starter", progress: 67, sessions: "2 of 3 completed", focus: "Strength base" },
    { name: "Core Stability", progress: 15, sessions: "Not started", focus: "Control and posture" },
    { name: "Upper Body Power", progress: 42, sessions: "3 of 7 completed", focus: "Bench and pull" }
  ];

  return (
    <AppLayout title="Workouts" subtitle="Track and complete your exercises" navItems={clientNav}>
      <div className="space-y-5">
        <Card className="bg-slate-950 text-white">
          <p className="text-sm text-white/60">Active plan</p>
          <h1 className="mt-2 text-3xl font-semibold">This week: 1 more workout to stay on pace.</h1>
          <Button className="mt-5 w-full sm:w-auto">Start workout</Button>
        </Card>

        <div className="space-y-3">
          {workouts.map((workout) => (
            <Card key={workout.name}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{workout.name}</CardTitle>
                  <CardDescription>{workout.focus}</CardDescription>
                </div>
                <Badge variant={workout.progress > 50 ? "success" : "info"}>{workout.progress}%</Badge>
              </div>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${workout.progress}%` }} />
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-mutedForeground">{workout.sessions}</p>
                <Button className="w-full sm:w-auto">Open plan</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default ClientWorkoutsPage;
