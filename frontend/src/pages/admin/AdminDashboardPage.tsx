import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { StatCard } from "../../components/charts/StatCard";
import { ChartCard } from "../../components/charts/ChartCard";
import { apiRequest } from "../../services/api";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { SmartSuggestionCard } from "../../components/smart/SmartGymUI";

interface DashboardResponse {
  metrics: {
    totalMembers: number;
    activeMemberships: number;
    monthlyRevenue: number;
    expiringMemberships: number;
    dailyCheckIns: number;
    classAttendance: number;
  };
  charts: {
    revenue: { label: string; value: number }[];
    memberGrowth: { label: string; value: number }[];
    attendance: { label: string; value: number }[];
  };
  trainerPerformance: { trainerId: string; name: string; classes: number; attendance: number }[];
}

type CrowdStatus = "LOW" | "MEDIUM" | "BUSY" | "VERY_BUSY";

interface CrowdHour {
  hour: number;
  label: string;
  plannedCount: number;
  historicalAverage: number;
  estimatedPeople: number;
  status: CrowdStatus;
  isGoodTime: boolean;
}

interface SmartDashboardResponse {
  now: {
    peopleInside: number;
    status: CrowdStatus;
  };
  today: {
    bestTime: CrowdHour | null;
    worstTime: CrowdHour | null;
    hourlyForecast: CrowdHour[];
  };
  tomorrow: {
    totalPlannedVisits: number;
    mostPlannedHour: { label: string; hour: number; count: number } | null;
  };
  missedPlannedVisits: number;
  suggestion: string;
}

interface PlannedVisit {
  id: string;
  plannedStartTime: string;
  status: string;
  member: {
    user: {
      name: string;
      email: string;
    };
  };
}

interface PlannedVisitsResponse {
  items: PlannedVisit[];
}

const fallback: DashboardResponse = {
  metrics: {
    totalMembers: 1320,
    activeMemberships: 1184,
    monthlyRevenue: 42850,
    expiringMemberships: 24,
    dailyCheckIns: 168,
    classAttendance: 520
  },
  charts: {
    revenue: [
      { label: "Apr", value: 32000 },
      { label: "May", value: 34500 },
      { label: "Jun", value: 36000 },
      { label: "Jul", value: 39000 },
      { label: "Aug", value: 41000 },
      { label: "Sep", value: 42850 }
    ],
    memberGrowth: [
      { label: "Apr", value: 90 },
      { label: "May", value: 110 },
      { label: "Jun", value: 98 },
      { label: "Jul", value: 130 },
      { label: "Aug", value: 150 },
      { label: "Sep", value: 160 }
    ],
    attendance: [
      { label: "Mon", value: 120 },
      { label: "Tue", value: 150 },
      { label: "Wed", value: 160 },
      { label: "Thu", value: 170 },
      { label: "Fri", value: 190 },
      { label: "Sat", value: 210 },
      { label: "Sun", value: 130 }
    ]
  },
  trainerPerformance: [
    { trainerId: "1", name: "Alex Carter", classes: 12, attendance: 210 },
    { trainerId: "2", name: "Riya Patel", classes: 9, attendance: 168 },
    { trainerId: "3", name: "Noah Kim", classes: 11, attendance: 184 }
  ]
};

const AdminDashboardPage: React.FC = () => {
  const { data } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: () => apiRequest<DashboardResponse>("/dashboard/admin"),
    retry: 1
  });
  const smartDashboard = useQuery({
    queryKey: ["admin-smart-dashboard"],
    queryFn: () => apiRequest<SmartDashboardResponse>("/admin/smart-dashboard"),
    retry: 1,
    refetchInterval: 60000
  });
  const plannedVisits = useQuery({
    queryKey: ["admin-planned-visits"],
    queryFn: () => apiRequest<PlannedVisitsResponse>("/admin/crowd/planned-visits"),
    retry: 1
  });

  const dashboard = data ?? fallback;
  const isFallback = !data;

  return (
    <AppLayout title="Owner Dashboard" subtitle="What is happening now, what to fix, and what action to take" navItems={adminNav}>
      <div className="space-y-6">
        {isFallback ? (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-700">
            Showing fallback demo data for classic business metrics because the dashboard API did not return data.
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="bg-slate-950 text-white">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">People Inside Now</p>
            <p className="mt-3 text-5xl font-semibold leading-none text-primary">{smartDashboard.data?.now.peopleInside ?? "..."}</p>
            <p className="mt-3 text-sm text-white/65">Live floor pressure</p>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-[0.2em] text-mutedForeground">Current Crowd</p>
            <div className="mt-4">
              <StatusBadge status={smartDashboard.data?.now.status ?? "LOW"} />
            </div>
          </Card>
          <StatCard label="Peak Hour Today" value={smartDashboard.data?.today.worstTime?.label ?? "..."} accent="secondary" />
          <StatCard label="Quietest Hour" value={smartDashboard.data?.today.bestTime?.label ?? "..."} accent="accent" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <Card>
            <CardTitle>Tomorrow Planning</CardTitle>
            {smartDashboard.data ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedForeground">Planned Visits</p>
                  <p className="mt-2 text-3xl font-semibold text-primary">
                    {smartDashboard.data.tomorrow.totalPlannedVisits}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedForeground">Most Planned</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {smartDashboard.data.tomorrow.mostPlannedHour?.label ?? "None"}
                  </p>
                  <p className="text-xs text-mutedForeground">
                    {smartDashboard.data.tomorrow.mostPlannedHour
                      ? `${smartDashboard.data.tomorrow.mostPlannedHour.count} members`
                      : "No plans yet"}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-mutedForeground">Missed Plans</p>
                  <p className="mt-2 text-3xl font-semibold text-amber-600">
                    {smartDashboard.data.missedPlannedVisits}
                  </p>
                  <p className="text-xs text-mutedForeground">Last 7 days</p>
                </div>
              </div>
            ) : (
              <SmartLoadingState label="Loading smart planning data" />
            )}
          </Card>

          <SmartSuggestionCard
            suggestion={smartDashboard.data?.suggestion ?? "Loading suggestion from live crowd data..."}
            action="Create quiet-hour reward"
          />
        </div>

        <Card>
          <CardTitle>Upcoming Planned Visits</CardTitle>
          <CardDescription>Member intent signals for staffing and crowd management.</CardDescription>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {plannedVisits.data?.items.length ? (
              plannedVisits.data.items.slice(0, 6).map((visit) => (
                <div key={visit.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{visit.member.user.name}</p>
                      <p className="text-xs text-mutedForeground">{visit.member.user.email}</p>
                    </div>
                    <Badge>{visit.status}</Badge>
                  </div>
                  <p className="mt-3 text-sm">{formatVisitDate(visit.plannedStartTime)}</p>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-border p-4 text-sm text-mutedForeground">
                No upcoming planned visits yet.
              </div>
            )}
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Total Members" value={dashboard.metrics.totalMembers} accent="primary" />
          <StatCard label="Active Memberships" value={dashboard.metrics.activeMemberships} accent="accent" />
          <StatCard label="Monthly Revenue" value={`$${dashboard.metrics.monthlyRevenue.toLocaleString()}`} accent="secondary" />
          <StatCard label="Expiring Soon" value={dashboard.metrics.expiringMemberships} />
          <StatCard label="Daily Check-ins" value={dashboard.metrics.dailyCheckIns} />
          <StatCard label="Class Attendance" value={dashboard.metrics.classAttendance} />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <ChartCard title="Revenue" description="Monthly revenue flow" data={dashboard.charts.revenue} />
          <ChartCard
            title="Member Growth"
            description="New memberships added"
            data={dashboard.charts.memberGrowth}
            color="#0ea5e9"
          />
          <ChartCard
            title="Attendance"
            description="Weekly class attendance"
            data={dashboard.charts.attendance}
            type="bar"
            color="#22c55e"
          />
        </div>

        <div className="rounded-2xl border border-border bg-card/60 p-6">
          <h3 className="text-lg font-semibold">Trainer Performance</h3>
          <p className="text-sm text-mutedForeground">Top trainers by class attendance</p>
          <div className="mt-4 space-y-3">
            {dashboard.trainerPerformance.map((trainer) => (
              <div
                key={trainer.trainerId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"
              >
                <div>
                  <p className="font-semibold">{trainer.name}</p>
                  <p className="text-xs text-mutedForeground">Classes: {trainer.classes}</p>
                </div>
                <div className="text-sm font-semibold text-primary">{trainer.attendance} check-ins</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

const StatusBadge: React.FC<{ status: CrowdStatus }> = ({ status }) => {
  const variant = status === "LOW" ? "success" : status === "MEDIUM" ? "info" : status === "BUSY" ? "warning" : "neutral";
  return <Badge variant={variant}>{status.replace("_", " ")}</Badge>;
};

const SmartLoadingState: React.FC<{ label: string }> = ({ label }) => (
  <div className="mt-4 rounded-xl border border-dashed border-border p-4 text-sm text-mutedForeground">{label}</div>
);

const formatVisitDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));

export default AdminDashboardPage;
