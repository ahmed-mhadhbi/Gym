import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";

const ClientClassesPage: React.FC = () => {
  const classes = [
    { name: "Power Yoga", time: "Tomorrow 08:00", spots: 4, intensity: "Low" },
    { name: "HIIT Express", time: "Wed 18:00", spots: 6, intensity: "High" },
    { name: "Mobility Flow", time: "Fri 07:30", spots: 8, intensity: "Medium" }
  ];

  return (
    <AppLayout title="Classes" subtitle="Browse and book your next session" navItems={clientNav}>
      <div className="space-y-4">
        {classes.map((session) => (
          <Card key={session.name}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle>{session.name}</CardTitle>
                <CardDescription>{session.time}</CardDescription>
              </div>
              <Badge variant={session.spots <= 4 ? "warning" : "success"}>{session.spots} spots</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>{session.intensity} intensity</Badge>
              <Badge variant="info">Trainer led</Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button>Book</Button>
              <Button variant="outline">Details</Button>
            </div>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
};

export default ClientClassesPage;
