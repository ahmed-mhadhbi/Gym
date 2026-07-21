import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { GymClass } from "../../types/models";

interface TrainerClass extends GymClass {
  bookings?: { id: string }[];
}

const TrainerClassesPage: React.FC = () => {
  const classes = useQuery({
    queryKey: ["trainer-classes"],
    queryFn: () => apiRequest<{ items: TrainerClass[] }>("/classes?pageSize=50")
  });
  const items = classes.data?.items ?? [];

  return (
    <AppLayout title="My Classes" subtitle="Your schedule, capacity, and attendance outlook" navItems={trainerNav}>
      <div className="space-y-4">
        {classes.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load classes</CardTitle><CardDescription>Try again when the connection is restored.</CardDescription></Card> : null}
        {classes.isLoading ? <LoadingState label="Loading your classes" /> : null}
        {!classes.isLoading && !classes.isError && !items.length ? <EmptyState title="No classes assigned" description="Classes assigned to you will appear here." /> : null}
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((session) => {
            const booked = session.bookings?.length ?? 0;
            const fill = session.capacity ? Math.round((booked / session.capacity) * 100) : 0;
            return (
              <Card key={session.id}>
                <div className="flex items-start justify-between gap-3">
                  <div><CardTitle>{session.name}</CardTitle><CardDescription>{formatClassTime(session.startTime)}</CardDescription></div>
                  <Badge variant={fill >= 90 ? "warning" : "info"}>{booked}/{session.capacity}</Badge>
                </div>
                <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, fill)}%` }} /></div>
                <p className="mt-3 text-sm text-mutedForeground">{fill}% of spots reserved</p>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

const formatClassTime = (value: string) => new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));

export default TrainerClassesPage;
