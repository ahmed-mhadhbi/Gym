import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { apiRequest } from "../../services/api";
import { User } from "../../types/models";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";

const AdminTrainersPage: React.FC = () => {
  const trainers = useQuery({ queryKey: ["trainers"], queryFn: () => apiRequest<{ items: User[] }>("/users?role=TRAINER&pageSize=100") });
  const items = trainers.data?.items ?? [];

  return (
    <AppLayout title="Trainers" subtitle="Your active coaching roster" navItems={adminNav}>
      <div className="space-y-5">
        <div className="flex items-end justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mutedForeground">Team</p><h2 className="mt-1 text-2xl font-extrabold">Coach roster</h2></div><span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-mutedForeground">{items.length} active</span></div>
        {trainers.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load trainers</CardTitle><CardDescription>Reconnect to GymPro and try again.</CardDescription></Card> : null}
        {trainers.isLoading ? <LoadingState label="Loading trainer roster" /> : null}
        {!trainers.isLoading && !trainers.isError && !items.length ? <EmptyState title="No trainers found" description="Trainer accounts will appear here." /> : null}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((trainer) => <Card key={trainer.id}><div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><Avatar name={trainer.name} src={trainer.profileImageUrl} /><div className="min-w-0"><CardTitle className="truncate">{trainer.name}</CardTitle><CardDescription className="truncate">{trainer.email}</CardDescription></div></div><Badge variant="success">Active</Badge></div><p className="mt-5 rounded-xl bg-muted/40 p-3 text-sm text-mutedForeground">{trainer.phone ?? "No phone number added"}</p></Card>)}
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminTrainersPage;
