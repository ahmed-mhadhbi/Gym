import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Button } from "../../components/ui/Button";

const TrainerClientsPage: React.FC = () => {
  const clients = [
    { name: "Jamie S.", goal: "Strength", progress: "On track" },
    { name: "Lina M.", goal: "Fat loss", progress: "Weekly check-in" },
    { name: "Chris P.", goal: "Mobility", progress: "Needs update" }
  ];

  return (
    <AppLayout title="My Clients" subtitle="Track progress and adjust plans" navItems={trainerNav}>
      <div className="grid gap-4 md:grid-cols-2">
        {clients.map((client) => (
          <div key={client.name} className="rounded-2xl border border-border bg-card p-5">
            <h4 className="text-lg font-semibold">{client.name}</h4>
            <p className="text-sm text-mutedForeground">Goal: {client.goal}</p>
            <p className="mt-2 text-xs text-mutedForeground">{client.progress}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline">Update Progress</Button>
              <Button variant="ghost">Assign Workout</Button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default TrainerClientsPage;
