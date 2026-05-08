import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { StatCard } from "../../components/charts/StatCard";

const TrainerDashboardPage: React.FC = () => {
  return (
    <AppLayout title="Trainer Overview" subtitle="Your daily focus and client performance" navItems={trainerNav}>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="My Clients" value={24} accent="primary" />
        <StatCard label="Today's Classes" value={3} accent="secondary" />
        <StatCard label="Workouts Assigned" value={12} accent="accent" />
      </div>
    </AppLayout>
  );
};

export default TrainerDashboardPage;
