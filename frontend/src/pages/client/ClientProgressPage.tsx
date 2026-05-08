import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { ChartCard } from "../../components/charts/ChartCard";

const ClientProgressPage: React.FC = () => {
  const weightData = [
    { label: "Week 1", value: 82 },
    { label: "Week 2", value: 81.4 },
    { label: "Week 3", value: 80.9 },
    { label: "Week 4", value: 80.2 },
    { label: "Week 5", value: 79.8 }
  ];

  const strengthData = [
    { label: "Week 1", value: 60 },
    { label: "Week 2", value: 65 },
    { label: "Week 3", value: 70 },
    { label: "Week 4", value: 72 },
    { label: "Week 5", value: 76 }
  ];

  return (
    <AppLayout title="Progress" subtitle="Track your body metrics and strength" navItems={clientNav}>
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Weight (kg)" description="Weekly weight trend" data={weightData} />
        <ChartCard title="Strength (kg)" description="Main lift progress" data={strengthData} color="#0ea5e9" />
      </div>
    </AppLayout>
  );
};

export default ClientProgressPage;
