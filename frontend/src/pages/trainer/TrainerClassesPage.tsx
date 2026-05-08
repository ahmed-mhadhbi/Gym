import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Button } from "../../components/ui/Button";

const TrainerClassesPage: React.FC = () => {
  const classes = [
    { name: "HIIT Blast", time: "08:00 AM", capacity: 20 },
    { name: "Strength Foundations", time: "12:00 PM", capacity: 16 },
    { name: "Mobility Flow", time: "05:30 PM", capacity: 18 }
  ];

  return (
    <AppLayout title="My Classes" subtitle="Manage schedules and attendance" navItems={trainerNav}>
      <div className="grid gap-4 lg:grid-cols-2">
        {classes.map((session) => (
          <div key={session.name} className="rounded-2xl border border-border bg-card p-5">
            <h4 className="text-lg font-semibold">{session.name}</h4>
            <p className="text-sm text-mutedForeground">{session.time}</p>
            <p className="mt-2 text-xs text-mutedForeground">Capacity {session.capacity}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline">View Participants</Button>
              <Button variant="ghost">Mark Attendance</Button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default TrainerClassesPage;
