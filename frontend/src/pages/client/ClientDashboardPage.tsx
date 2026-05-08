import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { StatCard } from "../../components/charts/StatCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { apiRequest } from "../../services/api";
import { Attendance } from "../../types/models";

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

interface CrowdNow {
  peopleInside: number;
  status: CrowdStatus;
  averageWorkoutMinutes: number;
  generatedAt: string;
}

interface CrowdToday {
  bestTime: CrowdHour | null;
  worstTime: CrowdHour | null;
  hourlyForecast: CrowdHour[];
}

interface CrowdWeek {
  hours: number[];
  days: { date: string; label: string; hours: CrowdHour[] }[];
}

interface PlannedVisit {
  id: string;
  plannedStartTime: string;
  plannedEndTime?: string;
  status: "PLANNED" | "COMPLETED" | "MISSED" | "CANCELLED";
  insight: {
    plannedCount: number;
    estimatedPeople: number;
    status: CrowdStatus;
    isGoodTime: boolean;
  };
}

interface PlannedVisitsResponse {
  items: PlannedVisit[];
  tomorrowPlan: PlannedVisit | null;
}

interface AttendanceResponse {
  items: Attendance[];
}

const ClientDashboardPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [showPlanner, setShowPlanner] = React.useState(false);
  const [showCustomPromptPlanner, setShowCustomPromptPlanner] = React.useState(false);
  const [dismissPrompt, setDismissPrompt] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState(defaultPlannerDate());
  const [selectedHour, setSelectedHour] = React.useState("18:00");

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
  const plannedVisits = useQuery({
    queryKey: ["member-planned-visits"],
    queryFn: () => apiRequest<PlannedVisitsResponse>("/member/planned-visits")
  });
  const recentAttendance = useQuery({
    queryKey: ["member-recent-attendance"],
    queryFn: () => apiRequest<AttendanceResponse>("/attendance?pageSize=1"),
    retry: 1
  });

  const createPlan = useMutation({
    mutationFn: (plannedStartTime: string) =>
      apiRequest("/member/planned-visits", {
        method: "POST",
        body: JSON.stringify({ plannedStartTime })
      }),
    onSuccess: () => {
      setShowPlanner(false);
      setShowCustomPromptPlanner(false);
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-today"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    }
  });

  const cancelPlan = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/member/planned-visits/${id}/cancel`, {
        method: "PATCH"
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    }
  });

  const tomorrowPlan = plannedVisits.data?.tomorrowPlan;
  const latestCheckIn = recentAttendance.data?.items[0];
  const showTomorrowPrompt =
    Boolean(latestCheckIn && wasToday(latestCheckIn.checkInTime) && !tomorrowPlan && !dismissPrompt);

  const submitSelectedPlan = () => {
    createPlan.mutate(toIsoDateTime(selectedDate, selectedHour));
  };

  const planSameTimeTomorrow = () => {
    if (!latestCheckIn) return;
    const checkIn = new Date(latestCheckIn.checkInTime);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(checkIn.getHours(), 0, 0, 0);
    createPlan.mutate(tomorrow.toISOString());
  };

  return (
    <AppLayout title="Smart Gym" subtitle="Live crowd insight and training plans" navItems={clientNav}>
      <div className="space-y-6">
        {crowdNow.isError || crowdToday.isError || crowdWeek.isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Crowd data is temporarily unavailable</CardTitle>
            <CardDescription>Existing features still work. Try refreshing once the backend is reachable.</CardDescription>
          </Card>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Inside Now" value={crowdNow.data?.peopleInside ?? "..."} accent="primary" />
          <Card>
            <p className="text-xs uppercase tracking-[0.2em] text-mutedForeground">Current Crowd</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <StatusBadge status={crowdNow.data?.status ?? "LOW"} />
              <span className="text-xs text-mutedForeground">
                {crowdNow.data ? `${crowdNow.data.averageWorkoutMinutes} min estimate` : "Loading"}
              </span>
            </div>
          </Card>
          <StatCard label="Best Time Today" value={crowdToday.data?.bestTime?.label ?? "..."} accent="accent" />
          <StatCard label="Worst Time Today" value={crowdToday.data?.worstTime?.label ?? "..."} accent="secondary" />
        </div>

        {showTomorrowPrompt ? (
          <Card className="border-primary/30 bg-primary/10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <CardTitle>Are you training tomorrow?</CardTitle>
                <CardDescription>Plan your next visit so the crowd forecast becomes smarter for everyone.</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={planSameTimeTomorrow} disabled={createPlan.isPending}>
                  Same time as today
                </Button>
                <Button variant="outline" onClick={() => setShowCustomPromptPlanner((value) => !value)}>
                  Choose another time
                </Button>
                <Button variant="ghost" onClick={() => setDismissPrompt(true)}>
                  No
                </Button>
              </div>
            </div>
            {showCustomPromptPlanner ? (
              <PlannerForm
                selectedDate={selectedDate}
                selectedHour={selectedHour}
                onDateChange={setSelectedDate}
                onHourChange={setSelectedHour}
                onSubmit={submitSelectedPlan}
                isSubmitting={createPlan.isPending}
              />
            ) : null}
          </Card>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle>Today's Hourly Forecast</CardTitle>
                <CardDescription>Historical check-ins plus member plans for each hour.</CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowPlanner((value) => !value)}>
                I'm going
              </Button>
            </div>

            {showPlanner ? (
              <PlannerForm
                selectedDate={selectedDate}
                selectedHour={selectedHour}
                onDateChange={setSelectedDate}
                onHourChange={setSelectedHour}
                onSubmit={submitSelectedPlan}
                isSubmitting={createPlan.isPending}
              />
            ) : null}

            <div className="mt-6 h-72">
              {crowdToday.data ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={crowdToday.data.hourlyForecast}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="label" stroke="#94a3b8" interval={1} />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: "#0f172a", borderRadius: 12, border: "none" }} />
                    <Bar dataKey="estimatedPeople" fill="#f97316" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <LoadingState label="Loading forecast" />
              )}
            </div>
          </Card>

          <Card>
            <CardTitle>Tomorrow's Plan</CardTitle>
            {tomorrowPlan ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xl font-semibold">{formatPlanDate(tomorrowPlan.plannedStartTime)}</p>
                      <p className="mt-1 text-sm text-mutedForeground">
                        {tomorrowPlan.insight.plannedCount} members are already planning to train.
                      </p>
                    </div>
                    <StatusBadge status={tomorrowPlan.insight.status} />
                  </div>
                  <p className="mt-3 text-sm">
                    {tomorrowPlan.insight.isGoodTime
                      ? "This looks like a good time to train."
                      : "This slot may feel crowded. A quieter hour could be better."}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => cancelPlan.mutate(tomorrowPlan.id)}
                  disabled={cancelPlan.isPending}
                >
                  Cancel plan
                </Button>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-border p-4 text-sm text-mutedForeground">
                No training plan for tomorrow yet.
              </div>
            )}
          </Card>
        </div>

        <Card>
          <CardTitle>Weekly Crowd Prediction</CardTitle>
          <CardDescription>Simple heatmap from historical check-ins and planned visits.</CardDescription>
          {crowdWeek.data ? <WeeklyHeatmap week={crowdWeek.data} /> : <LoadingState label="Loading weekly prediction" />}
        </Card>
      </div>
    </AppLayout>
  );
};

const PlannerForm: React.FC<{
  selectedDate: string;
  selectedHour: string;
  onDateChange: (value: string) => void;
  onHourChange: (value: string) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}> = ({ selectedDate, selectedHour, onDateChange, onHourChange, onSubmit, isSubmitting }) => (
  <div className="mt-4 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-[1fr_1fr_auto]">
    <label className="text-sm font-medium">
      Date
      <input
        className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
        type="date"
        min={new Date().toISOString().slice(0, 10)}
        value={selectedDate}
        onChange={(event) => onDateChange(event.target.value)}
      />
    </label>
    <label className="text-sm font-medium">
      Hour
      <select
        className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
        value={selectedHour}
        onChange={(event) => onHourChange(event.target.value)}
      >
        {Array.from({ length: 18 }, (_, index) => index + 5).map((hour) => (
          <option key={hour} value={`${hour.toString().padStart(2, "0")}:00`}>
            {hour.toString().padStart(2, "0")}:00
          </option>
        ))}
      </select>
    </label>
    <Button className="self-end" onClick={onSubmit} disabled={isSubmitting}>
      Save plan
    </Button>
  </div>
);

const WeeklyHeatmap: React.FC<{ week: CrowdWeek }> = ({ week }) => (
  <div className="mt-5 overflow-x-auto">
    <div className="min-w-[760px] space-y-2">
      <div className="grid grid-cols-[70px_repeat(18,minmax(32px,1fr))] gap-2 text-xs text-mutedForeground">
        <span />
        {week.hours.map((hour) => (
          <span key={hour} className="text-center">
            {hour}
          </span>
        ))}
      </div>
      {week.days.map((day) => (
        <div key={day.date} className="grid grid-cols-[70px_repeat(18,minmax(32px,1fr))] gap-2">
          <div className="flex items-center text-sm font-semibold">{day.label}</div>
          {day.hours.map((hour) => (
            <div
              key={`${day.date}-${hour.hour}`}
              title={`${day.label} ${hour.label}: ${hour.estimatedPeople} expected`}
              className={`h-9 rounded-md ${heatClass(hour.status)} flex items-center justify-center text-[11px] font-semibold`}
            >
              {hour.estimatedPeople}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const StatusBadge: React.FC<{ status: CrowdStatus }> = ({ status }) => {
  const variant = status === "LOW" ? "success" : status === "MEDIUM" ? "info" : status === "BUSY" ? "warning" : "neutral";
  return <Badge variant={variant}>{status.replace("_", " ")}</Badge>;
};

const LoadingState: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex h-full min-h-32 items-center justify-center rounded-xl border border-dashed border-border text-sm text-mutedForeground">
    {label}
  </div>
);

const heatClass = (status: CrowdStatus) => {
  if (status === "LOW") return "bg-emerald-500/15 text-emerald-700";
  if (status === "MEDIUM") return "bg-sky-500/15 text-sky-700";
  if (status === "BUSY") return "bg-amber-500/20 text-amber-700";
  return "bg-rose-500/20 text-rose-700";
};

const defaultPlannerDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().slice(0, 10);
};

const toIsoDateTime = (date: string, hour: string) => new Date(`${date}T${hour}:00`).toISOString();

const formatPlanDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));

const wasToday = (value: string) => {
  const date = new Date(value);
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

export default ClientDashboardPage;
