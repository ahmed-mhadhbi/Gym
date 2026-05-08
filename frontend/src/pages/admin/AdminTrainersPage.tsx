import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Button } from "../../components/ui/Button";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { User } from "../../types/models";

interface UsersResponse {
  items: User[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminTrainersPage: React.FC = () => {
  const { data } = useQuery({
    queryKey: ["trainers"],
    queryFn: () => apiRequest<UsersResponse>("/users?role=TRAINER")
  });

  const trainers = data?.items ?? [];

  return (
    <AppLayout title="Trainers" subtitle="Coach roster and assignments" navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Active Trainers</h3>
          <Button>Add Trainer</Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="rounded-2xl border border-border bg-card p-5">
              <h4 className="text-lg font-semibold">{trainer.name}</h4>
              <p className="text-sm text-mutedForeground">{trainer.email}</p>
              <p className="mt-2 text-xs text-mutedForeground">{trainer.phone ?? "No phone"}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="outline">Assign Clients</Button>
                <Button variant="ghost">View Schedule</Button>
              </div>
            </div>
          ))}
          {trainers.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm text-mutedForeground">
              No trainers yet. Add a trainer to start scheduling classes.
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminTrainersPage;
