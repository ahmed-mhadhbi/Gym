import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Button } from "../../components/ui/Button";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { MembershipPlan } from "../../types/models";

const AdminPlansPage: React.FC = () => {
  const { data } = useQuery({
    queryKey: ["plans"],
    queryFn: () => apiRequest<MembershipPlan[]>("/plans")
  });

  const plans = data ?? [];

  return (
    <AppLayout title="Membership Plans" subtitle="Pricing and plan management" navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Active Plans</h3>
          <Button>Create Plan</Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-mutedForeground">{plan.name}</p>
              <h4 className="mt-2 text-3xl font-semibold">${plan.price.toFixed(2)}</h4>
              <p className="mt-2 text-sm text-mutedForeground">{plan.durationDays} days</p>
              <div className="mt-4 flex gap-2">
                <Button variant="outline">Edit</Button>
                <Button variant="ghost">Archive</Button>
              </div>
            </div>
          ))}
          {plans.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm text-mutedForeground">
              No plans yet. Create your first membership plan.
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminPlansPage;
