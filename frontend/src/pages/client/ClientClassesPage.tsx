import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Button } from "../../components/ui/Button";

const ClientClassesPage: React.FC = () => {
  const classes = [
    { name: "Power Yoga", time: "Tomorrow 8:00 AM", spots: 4 },
    { name: "HIIT Express", time: "Wed 6:00 PM", spots: 6 },
    { name: "Mobility Flow", time: "Fri 7:30 AM", spots: 8 }
  ];

  return (
    <AppLayout title="Classes" subtitle="Browse and book your next session" navItems={clientNav}>
      <div className="grid gap-4 lg:grid-cols-2">
        {classes.map((session) => (
          <div key={session.name} className="rounded-2xl border border-border bg-card p-5">
            <h4 className="text-lg font-semibold">{session.name}</h4>
            <p className="text-sm text-mutedForeground">{session.time}</p>
            <p className="mt-2 text-xs text-mutedForeground">{session.spots} spots left</p>
            <div className="mt-4 flex gap-2">
              <Button>Book</Button>
              <Button variant="outline">Details</Button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default ClientClassesPage;
