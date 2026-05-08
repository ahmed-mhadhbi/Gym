import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Button } from "../../components/ui/Button";

const TrainerWorkoutsPage: React.FC = () => {
  const workouts = [
    { name: "Power Circuit", client: "Jamie S.", date: "Today" },
    { name: "Mobility Reset", client: "Lina M.", date: "Tomorrow" },
    { name: "Strength 3x3", client: "Chris P.", date: "Fri" }
  ];

  return (
    <AppLayout title="Workout Plans" subtitle="Assign and edit training blocks" navItems={trainerNav}>
      <div className="space-y-4">
        {workouts.map((workout) => (
          <div key={workout.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
            <div>
              <h4 className="text-lg font-semibold">{workout.name}</h4>
              <p className="text-sm text-mutedForeground">{workout.client} - {workout.date}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Edit</Button>
              <Button variant="ghost">Assign</Button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default TrainerWorkoutsPage;
