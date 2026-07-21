import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { CrowdStatusBadge, EmptyState, LoadingState, ProgressCard, statusBarClass } from "../../components/smart/SmartGymUI";
import { useAuth } from "../../hooks/useAuth";
import { apiRequest, getErrorMessage } from "../../services/api";
import { Attendance } from "../../types/models";
import { CrowdNow, CrowdToday, CrowdWeek, PlannedVisitsResponse } from "../../types/smartGym";
import { localDateTimeToIso, toDateInputValue } from "../../utils/date";

interface AttendanceResponse {
  items: Attendance[];
}

const ClientDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = React.useState(defaultPlannerDate());
  const [selectedHour, setSelectedHour] = React.useState("11:00");
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [actionError, setActionError] = React.useState<string | null>(null);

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
      setActionError(null);
      setSuccessMessage(`You planned ${formatPlanDate(toIsoDateTime(selectedDate, selectedHour))}.`);
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-today"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    },
    onError: (error: unknown) => {
      setSuccessMessage(null);
      setActionError(getErrorMessage(error, "Could not plan this workout"));
    }
  });

  const cancelPlan = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/member/planned-visits/${id}/cancel`, {
        method: "PATCH"
      }),
    onSuccess: () => {
      setActionError(null);
      setSuccessMessage(null);
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    },
    onError: (error: unknown) => setActionError(getErrorMessage(error, "Could not cancel this plan"))
  });

  const tomorrowPlan = plannedVisits.data?.tomorrowPlan;
  const latestCheckIn = recentAttendance.data?.items[0];
  const selectedInsight = getSelectedInsight(crowdWeek.data, selectedDate, selectedHour) ?? getSelectedInsightFromToday(crowdToday.data, selectedHour);
  const firstName = user?.name?.split(" ")[0] || "Ahmed";

  const planSameTimeTomorrow = () => {
    const checkIn = latestCheckIn ? new Date(latestCheckIn.checkInTime) : new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const preferredHour = Number.isNaN(checkIn.getTime()) ? 11 : checkIn.getHours();
    tomorrow.setHours(preferredHour, 0, 0, 0);
    setSelectedDate(toDateInputValue(tomorrow));
    setSelectedHour(`${tomorrow.getHours().toString().padStart(2, "0")}:00`);
    createPlan.mutate(tomorrow.toISOString());
  };

  return (
    <AppLayout title="Gym Today" subtitle="Live crowd, plan, rewards, and progress" navItems={clientNav}>
      <div className="space-y-5">
        <section className="rounded-[1.7rem] border border-primary/25 bg-[#11150e] p-5 text-white shadow-soft sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-white/65">Hi {firstName}</p>
              <h1 className="mt-1 text-3xl font-semibold leading-tight">Ready for a smarter session?</h1>
              <p className="mt-2 text-sm text-white/65">Gold membership: 24 days remaining</p>
            </div>
            <CrowdStatusBadge status={crowdNow.data?.status} />
          </div>

          <div className="mt-6 grid grid-cols-[1.2fr_0.8fr] gap-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/55">People inside now</p>
              <p className="mt-2 text-5xl font-semibold leading-none text-primary">
                {crowdNow.isLoading ? "..." : crowdNow.data?.peopleInside ?? "--"}
              </p>
              <p className="mt-2 text-sm text-white/70">{crowdNow.data?.averageWorkoutMinutes ?? 75} min average workout</p>
            </div>
            <div className="space-y-3">
              <TimePill label="Best" value={crowdToday.data?.bestTime?.label ?? "--"} />
              <TimePill label="Worst" value={crowdToday.data?.worstTime?.label ?? "--"} muted />
            </div>
          </div>
        </section>

        {crowdNow.isError || crowdToday.isError || crowdWeek.isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Could not load crowd data</CardTitle>
            <CardDescription>Try again in a moment. Planning and profile actions remain available.</CardDescription>
          </Card>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle>I'm Going</CardTitle>
                <CardDescription>Plan your next workout and help the forecast improve.</CardDescription>
              </div>
              <Badge variant="info">Live intent</Badge>
            </div>

            {tomorrowPlan ? (
              <div className="mt-4 rounded-2xl border border-border bg-muted/35 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xl font-semibold">{formatPlanDate(tomorrowPlan.plannedStartTime)}</p>
                    <p className="mt-1 text-sm text-mutedForeground">
                      {tomorrowPlan.insight.plannedCount} members are already planning to train.
                    </p>
                  </div>
                  <CrowdStatusBadge status={tomorrowPlan.insight.status} />
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Button className="w-full" onClick={() => navigate("/client/plan")}>
                    Change time
                  </Button>
                  <Button className="w-full" variant="outline" disabled={cancelPlan.isPending} onClick={() => cancelPlan.mutate(tomorrowPlan.id)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <PlanQuickForm
                selectedDate={selectedDate}
                selectedHour={selectedHour}
                plannedCount={selectedInsight?.plannedCount ?? 0}
                expectedPeople={selectedInsight?.estimatedPeople}
                status={selectedInsight?.status}
                isSubmitting={createPlan.isPending}
                onDateChange={setSelectedDate}
                onHourChange={setSelectedHour}
                onPlan={() => createPlan.mutate(toIsoDateTime(selectedDate, selectedHour))}
                onSameTime={planSameTimeTomorrow}
              />
            )}

            {successMessage ? (
              <p className="mt-3 rounded-xl bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                {successMessage}
              </p>
            ) : null}
            {actionError ? (
              <p role="alert" className="mt-3 rounded-xl bg-rose-500/12 px-3 py-2 text-sm font-medium text-rose-700 dark:text-rose-300">
                {actionError}
              </p>
            ) : null}
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ProgressCard title="Loyalty Points" value="320" description="80 points until a free protein shake. Demo fallback." progress={80} />
            <ProgressCard title="Current Streak" value="3 weeks" description="1 more visit completes this week. Demo fallback." progress={75} tone="accent" />
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <ActionCard title="Live Crowd" value={crowdNow.data?.status?.replace("_", " ") ?? "Loading"} onClick={() => navigate("/client/crowd")} />
          <ActionCard title="Next Class" value="HIIT Express, Wed 18:00" description="Demo fallback" onClick={() => navigate("/client/classes")} />
          <ActionCard title="Partner Matches" value="3 matches" description="Goal and schedule aligned" onClick={() => navigate("/client/partners")} />
        </section>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Today Hourly Forecast</CardTitle>
              <CardDescription>Swipe the hours to spot quieter training windows.</CardDescription>
            </div>
            <Button variant="outline" onClick={() => navigate("/client/crowd")}>
              Details
            </Button>
          </div>
          {crowdToday.data ? <HourlyStrip hours={crowdToday.data.hourlyForecast} /> : <LoadingState label="Loading forecast" />}
        </Card>
      </div>
    </AppLayout>
  );
};

const TimePill: React.FC<{ label: string; value: string; muted?: boolean }> = ({ label, value, muted }) => (
  <div className="rounded-2xl bg-white/10 p-3">
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">{label} time</p>
    <p className={muted ? "mt-1 text-lg font-semibold text-amber-200" : "mt-1 text-lg font-semibold text-emerald-200"}>{value}</p>
  </div>
);

const PlanQuickForm: React.FC<{
  selectedDate: string;
  selectedHour: string;
  plannedCount: number;
  expectedPeople?: number;
  status?: "LOW" | "MEDIUM" | "BUSY" | "VERY_BUSY";
  isSubmitting: boolean;
  onDateChange: (value: string) => void;
  onHourChange: (value: string) => void;
  onPlan: () => void;
  onSameTime: () => void;
}> = ({ selectedDate, selectedHour, plannedCount, expectedPeople, status = "MEDIUM", isSubmitting, onDateChange, onHourChange, onPlan, onSameTime }) => (
  <div className="mt-4 space-y-4">
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-semibold">
        Day
        <input
          className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
          type="date"
          min={toDateInputValue(new Date())}
          value={selectedDate}
          onChange={(event) => onDateChange(event.target.value)}
        />
      </label>
      <label className="text-sm font-semibold">
        Hour
        <select
          className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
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
    </div>
    <div className="rounded-2xl border border-border bg-muted/35 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">{plannedCount} members are already going.</p>
          <p className="text-sm text-mutedForeground">{expectedPeople ? `${expectedPeople} expected in the gym.` : "Expected crowd will appear after forecast loads."}</p>
        </div>
        <CrowdStatusBadge status={status} />
      </div>
    </div>
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button className="w-full" onClick={onPlan} disabled={isSubmitting}>
        {isSubmitting ? "Planning..." : "Plan my next workout"}
      </Button>
      <Button className="w-full" variant="outline" onClick={onSameTime} disabled={isSubmitting}>
        Same time tomorrow
      </Button>
    </div>
  </div>
);

const ActionCard: React.FC<{ title: string; value: string; description?: string; onClick: () => void }> = ({ title, value, description, onClick }) => (
  <button
    className="rounded-2xl border border-border bg-card/92 p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    onClick={onClick}
  >
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mutedForeground">{title}</p>
    <p className="mt-2 text-xl font-semibold">{value}</p>
    {description ? <p className="mt-1 text-sm text-mutedForeground">{description}</p> : null}
  </button>
);

const HourlyStrip: React.FC<{ hours: CrowdToday["hourlyForecast"] }> = ({ hours }) => {
  if (!hours.length) {
    return <EmptyState title="No forecast yet" description="Check-ins and member plans will build the hourly forecast." />;
  }

  const max = Math.max(...hours.map((hour) => hour.estimatedPeople), 1);
  return (
    <div className="mt-5 overflow-x-auto pb-1 scrollbar-hidden">
      <div className="flex min-w-max gap-2">
        {hours.map((hour) => (
          <div key={hour.hour} className="w-16 rounded-2xl border border-border bg-muted/30 p-2 text-center">
            <div className="flex h-24 items-end justify-center">
              <div className={`w-7 rounded-full ${statusBarClass(hour.status)}`} style={{ height: `${Math.max(18, (hour.estimatedPeople / max) * 92)}%` }} />
            </div>
            <p className="mt-2 text-xs font-semibold">{hour.label}</p>
            <p className="text-[11px] text-mutedForeground">{hour.estimatedPeople}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const getSelectedInsight = (week: CrowdWeek | undefined, selectedDate: string, selectedHour: string) => {
  const day = week?.days.find((item) => item.date.slice(0, 10) === selectedDate);
  const hour = Number(selectedHour.slice(0, 2));
  return day?.hours.find((item) => item.hour === hour);
};

const getSelectedInsightFromToday = (today: CrowdToday | undefined, selectedHour: string) => {
  const hour = Number(selectedHour.slice(0, 2));
  return today?.hourlyForecast.find((item) => item.hour === hour);
};

const defaultPlannerDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return toDateInputValue(tomorrow);
};

const toIsoDateTime = localDateTimeToIso;

const formatPlanDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));

export default ClientDashboardPage;
