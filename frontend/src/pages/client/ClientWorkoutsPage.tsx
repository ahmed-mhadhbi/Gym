import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Button } from "../../components/ui/Button";

const ClientWorkoutsPage: React.FC = () => {
  const workouts = [
    { name: "Full Body Starter", progress: "2/3 completed" },
    { name: "Core Stability", progress: "Not started" }
  ];

  return (
    <AppLayout title="Workout Plan" subtitle="Track and complete your exercises" navItems={clientNav}>
      <div className="space-y-4">
        {workouts.map((workout) => (
          <div key={workout.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
            <div>
              <h4 className="text-lg font-semibold">{workout.name}</h4>
              <p className="text-sm text-mutedForeground">{workout.progress}</p>
            </div>
            <Button>Open Plan</Button>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default ClientWorkoutsPage;
