import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Button } from "../../components/ui/Button";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { GymClass } from "../../types/models";

interface ClassesResponse {
  items: GymClass[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminClassesPage: React.FC = () => {
  const { data } = useQuery({
    queryKey: ["classes"],
    queryFn: () => apiRequest<ClassesResponse>("/classes")
  });

  const classes = data?.items ?? [];

  return (
    <AppLayout title="Classes" subtitle="Schedule and capacity planning" navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Upcoming Classes</h3>
          <Button>Create Class</Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {classes.map((session) => (
            <div key={session.id} className="rounded-2xl border border-border bg-card p-5">
              <h4 className="text-lg font-semibold">{session.name}</h4>
              <p className="text-sm text-mutedForeground">Starts {new Date(session.startTime).toLocaleString()}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-mutedForeground">Capacity</span>
                <span className="font-semibold">{session.capacity}</span>
              </div>
            </div>
          ))}
          {classes.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm text-mutedForeground">
              Create a new class to start building your schedule.
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminClassesPage;
