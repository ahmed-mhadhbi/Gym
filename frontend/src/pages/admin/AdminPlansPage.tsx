import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { apiRequest } from "../../services/api";
import { MembershipPlan } from "../../types/models";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";

const AdminPlansPage: React.FC = () => {
  const plans = useQuery({ queryKey: ["plans"], queryFn: () => apiRequest<MembershipPlan[]>("/plans") });
  const items = plans.data ?? [];

  return (
    <AppLayout title="Membership Plans" subtitle="Your current pricing and access periods" navItems={adminNav}>
      <div className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mutedForeground">Catalog</p><h2 className="mt-1 text-2xl font-extrabold">Active plans</h2></div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-mutedForeground">{items.length} live</span>
        </div>
        {plans.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load plans</CardTitle><CardDescription>Reconnect to GymPro and try again.</CardDescription></Card> : null}
        {plans.isLoading ? <LoadingState label="Loading membership plans" /> : null}
        {!plans.isLoading && !plans.isError && !items.length ? <EmptyState title="No membership plans" description="Plans created in GymPro will appear here." /> : null}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((plan, index) => (
            <Card key={plan.id} className={index === 0 ? "border-primary/40 bg-primary/[0.06]" : ""}>
              <div className="flex items-start justify-between gap-3"><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mutedForeground">{plan.name}</p>{index === 0 ? <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-extrabold text-primaryForeground">Popular</span> : null}</div>
              <div className="mt-5 flex items-end gap-2"><p className="text-4xl font-extrabold">${plan.price.toFixed(2)}</p><span className="pb-1 text-sm text-mutedForeground">/{plan.durationDays} days</span></div>
              <div className="mt-5 h-px bg-border" />
              <p className="mt-4 text-sm text-mutedForeground">Full gym access with membership tracking and smart planning.</p>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminPlansPage;
