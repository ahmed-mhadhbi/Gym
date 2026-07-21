import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { apiRequest } from "../../services/api";
import { GymClass, User } from "../../types/models";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";

interface AdminClass extends GymClass { trainer?: User; bookings?: { id: string }[] }

const AdminClassesPage: React.FC = () => {
  const classes = useQuery({ queryKey: ["classes"], queryFn: () => apiRequest<{ items: AdminClass[] }>("/classes?pageSize=100") });
  const items = classes.data?.items ?? [];

  return (
    <AppLayout title="Classes" subtitle="Schedule health and capacity planning" navItems={adminNav}>
      <div className="space-y-5">
        <div className="flex items-end justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mutedForeground">Schedule</p><h2 className="mt-1 text-2xl font-extrabold">Upcoming classes</h2></div><span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-mutedForeground">{items.length} scheduled</span></div>
        {classes.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load classes</CardTitle><CardDescription>Reconnect to GymPro and try again.</CardDescription></Card> : null}
        {classes.isLoading ? <LoadingState label="Loading class schedule" /> : null}
        {!classes.isLoading && !classes.isError && !items.length ? <EmptyState title="No classes scheduled" description="Published classes will appear here." /> : null}
        <div className="grid gap-4 xl:grid-cols-2">
          {items.map((session) => {
            const booked = session.bookings?.length ?? 0;
            const fill = session.capacity ? Math.round((booked / session.capacity) * 100) : 0;
            return <Card key={session.id}><div className="flex items-start justify-between gap-3"><div><CardTitle>{session.name}</CardTitle><CardDescription>{formatClassTime(session.startTime)}</CardDescription></div><Badge variant={fill >= 90 ? "warning" : "info"}>{fill}% full</Badge></div><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-muted/40 p-3"><p className="text-xs text-mutedForeground">Trainer</p><p className="mt-1 font-bold">{session.trainer?.name ?? "Unassigned"}</p></div><div className="rounded-xl bg-muted/40 p-3"><p className="text-xs text-mutedForeground">Bookings</p><p className="mt-1 font-bold">{booked} / {session.capacity}</p></div></div></Card>;
          })}
        </div>
      </div>
    </AppLayout>
  );
};

const formatClassTime = (value: string) => new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));

export default AdminClassesPage;
