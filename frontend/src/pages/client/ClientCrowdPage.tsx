import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { CrowdStatusBadge, EmptyState, LoadingState, statusBarClass, statusSoftClass } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { CrowdHour, CrowdNow, CrowdToday, CrowdWeek } from "../../types/smartGym";

const ClientCrowdPage: React.FC = () => {
  const crowdNow = useQuery({
    queryKey: ["member-crowd-now"],
    queryFn: () => apiRequest<CrowdNow>("/member/crowd/now"),
    refetchInterval: 60000
  });
  const crowdToday = useQuery({
    queryKey: ["member-crowd-today"],
    queryFn: () => apiRequest<CrowdToday>("/member/crowd/today")
  });
  const crowdWeek = useQuery({
    queryKey: ["member-crowd-week"],
    queryFn: () => apiRequest<CrowdWeek>("/member/crowd/week")
  });

  return (
    <AppLayout title="Live Crowd" subtitle="Understand the gym in three seconds" navItems={clientNav}>
      <div className="space-y-5">
        {crowdNow.isError || crowdToday.isError || crowdWeek.isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Could not load crowd data</CardTitle>
            <CardDescription>Try again soon. The gym forecast depends on check-ins and planned visits.</CardDescription>
          </Card>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="bg-[#11150e] text-white">
            <p className="text-sm text-white/65">People inside now</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <p className="text-6xl font-semibold leading-none text-primary">{crowdNow.data?.peopleInside ?? "..."}</p>
              <CrowdStatusBadge status={crowdNow.data?.status} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <TimeBlock label="Best today" value={crowdToday.data?.bestTime?.label ?? "--"} />
              <TimeBlock label="Worst today" value={crowdToday.data?.worstTime?.label ?? "--"} danger />
            </div>
          </Card>

          <Card>
            <CardTitle>Today Forecast</CardTitle>
            <CardDescription>Estimated people by hour, including member plans.</CardDescription>
            {crowdToday.data ? <ForecastBars hours={crowdToday.data.hourlyForecast} /> : <LoadingState label="Loading today's forecast" />}
          </Card>
        </section>

        <Card>
          <CardTitle>Weekly Crowd Prediction</CardTitle>
          <CardDescription>Compact heatmap for the next seven days. Swipe horizontally on phone.</CardDescription>
          {crowdWeek.data ? <WeeklyPrediction week={crowdWeek.data} /> : <LoadingState label="Loading weekly prediction" />}
        </Card>
      </div>
    </AppLayout>
  );
};

const TimeBlock: React.FC<{ label: string; value: string; danger?: boolean }> = ({ label, value, danger }) => (
  <div className="rounded-2xl bg-white/10 p-4">
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">{label}</p>
    <p className={danger ? "mt-2 text-xl font-semibold text-amber-200" : "mt-2 text-xl font-semibold text-emerald-200"}>{value}</p>
  </div>
);

const ForecastBars: React.FC<{ hours: CrowdHour[] }> = ({ hours }) => {
  if (!hours.length) return <EmptyState title="No forecast yet" description="The forecast will appear as attendance history grows." />;
  const max = Math.max(...hours.map((hour) => hour.estimatedPeople), 1);

  return (
    <div className="mt-5 space-y-3">
      {hours.map((hour) => (
        <div key={hour.hour} className="grid grid-cols-[52px_1fr_auto] items-center gap-3">
          <p className="text-sm font-semibold">{hour.label}</p>
          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div className={statusBarClass(hour.status)} style={{ width: `${Math.max(8, (hour.estimatedPeople / max) * 100)}%`, height: "100%" }} />
          </div>
          <div className="flex min-w-20 justify-end">
            <CrowdStatusBadge status={hour.status} />
          </div>
        </div>
      ))}
    </div>
  );
};

const WeeklyPrediction: React.FC<{ week: CrowdWeek }> = ({ week }) => {
  if (!week.days.length) {
    return <EmptyState title="No weekly data yet" description="Member plans and check-ins will build this heatmap." />;
  }

  const visibleHours = week.hours.filter((hour) => hour >= 6 && hour <= 22);
  return (
    <div className="mt-5 overflow-x-auto pb-1 scrollbar-hidden">
      <div className="min-w-[680px] space-y-2">
        <div className="grid grid-cols-[64px_repeat(17,minmax(28px,1fr))] gap-2 text-[11px] text-mutedForeground">
          <span />
          {visibleHours.map((hour) => (
            <span key={hour} className="text-center">
              {hour}
            </span>
          ))}
        </div>
        {week.days.map((day) => (
          <div key={day.date} className="grid grid-cols-[64px_repeat(17,minmax(28px,1fr))] gap-2">
            <div className="flex items-center text-sm font-semibold">{day.label}</div>
            {visibleHours.map((visibleHour) => {
              const hour = day.hours.find((item) => item.hour === visibleHour);
              return (
                <div
                  key={`${day.date}-${visibleHour}`}
                  title={`${day.label} ${visibleHour}:00`}
                  className={`flex h-9 items-center justify-center rounded-lg text-[11px] font-semibold ${hour ? statusSoftClass(hour.status) : "bg-muted text-mutedForeground"}`}
                >
                  {hour?.estimatedPeople ?? "-"}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientCrowdPage;
