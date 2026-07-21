import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { CrowdStatusBadge, EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { localDateTimeToIso, toDateInputValue } from "../../utils/date";
import { apiRequest, getErrorMessage } from "../../services/api";
import { CrowdToday, CrowdWeek, PlannedVisitsResponse } from "../../types/smartGym";

const ClientPlanPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = React.useState(defaultPlannerDate());
  const [selectedHour, setSelectedHour] = React.useState("11:00");
  const [actionError, setActionError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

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

  const createPlan = useMutation({
    mutationFn: (plannedStartTime: string) =>
      apiRequest("/member/planned-visits", {
        method: "POST",
        body: JSON.stringify({ plannedStartTime })
      }),
    onSuccess: () => {
      setActionError(null);
      setSuccess(`You planned ${formatFullPlan(toIsoDateTime(selectedDate, selectedHour))}.`);
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    },
    onError: (error: unknown) => setActionError(getErrorMessage(error, "Could not save this plan"))
  });

  const cancelPlan = useMutation({
    mutationFn: (id: string) =>
      apiRequest(`/member/planned-visits/${id}/cancel`, {
        method: "PATCH"
      }),
    onSuccess: () => {
      setActionError(null);
      setSuccess(null);
      queryClient.invalidateQueries({ queryKey: ["member-planned-visits"] });
      queryClient.invalidateQueries({ queryKey: ["member-crowd-week"] });
    },
    onError: (error: unknown) => setActionError(getErrorMessage(error, "Could not cancel this plan"))
  });

  const insight = getSelectedInsight(crowdWeek.data, selectedDate, selectedHour) ?? getSelectedInsightFromToday(crowdToday.data, selectedHour);
  const tomorrowPlan = plannedVisits.data?.tomorrowPlan;

  return (
    <AppLayout title="Plan Workout" subtitle="Pick a smarter training window" navItems={clientNav}>
      <div className="space-y-5">
        {actionError ? (
          <p role="alert" className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-700 dark:text-rose-300">
            {actionError}
          </p>
        ) : null}
        <Card className="bg-[#11150e] text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-white/60">Next session</p>
              <h1 className="mt-1 text-3xl font-semibold leading-tight">Plan my next workout</h1>
            </div>
            <Badge variant="info">Smart crowd</Badge>
          </div>
          <p className="mt-3 text-sm text-white/65">Choose your day and hour. The app shows how many members already planned that slot.</p>
        </Card>

        {tomorrowPlan ? (
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle>You already have a plan</CardTitle>
                <CardDescription>{formatFullPlan(tomorrowPlan.plannedStartTime)}</CardDescription>
              </div>
              <CrowdStatusBadge status={tomorrowPlan.insight.status} />
            </div>
            <p className="mt-4 text-sm text-mutedForeground">{tomorrowPlan.insight.plannedCount} members are already going. Expected crowd: {tomorrowPlan.insight.status.replace("_", " ")}.</p>
            <Button className="mt-4 w-full" variant="outline" disabled={cancelPlan.isPending} onClick={() => cancelPlan.mutate(tomorrowPlan.id)}>
              Cancel tomorrow plan
            </Button>
          </Card>
        ) : null}

        <Card>
          <CardTitle>Choose a time</CardTitle>
          <CardDescription>Quick, touch-friendly planning for phone demos.</CardDescription>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Day
              <input
                className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                type="date"
                min={toDateInputValue(new Date())}
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
            </label>
            <label className="text-sm font-semibold">
              Hour
              <select
                className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                value={selectedHour}
                onChange={(event) => setSelectedHour(event.target.value)}
              >
                {Array.from({ length: 18 }, (_, index) => index + 5).map((hour) => (
                  <option key={hour} value={`${hour.toString().padStart(2, "0")}:00`}>
                    {hour.toString().padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 rounded-2xl border border-border bg-muted/35 p-4">
            {crowdWeek.isLoading || crowdToday.isLoading ? (
              <LoadingState compact label="Checking this time slot" />
            ) : insight ? (
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{insight.plannedCount} members already planned this time.</p>
                  <p className="mt-1 text-sm text-mutedForeground">Expected crowd: {insight.estimatedPeople} people. {insight.isGoodTime ? "Good training window." : "This may feel crowded."}</p>
                </div>
                <CrowdStatusBadge status={insight.status} />
              </div>
            ) : (
              <EmptyState title="No slot insight yet" description="You can still plan this session. Forecast data will improve as members use planning." />
            )}
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Button disabled={createPlan.isPending} onClick={() => createPlan.mutate(toIsoDateTime(selectedDate, selectedHour))}>
              {createPlan.isPending ? "Confirming..." : "Confirm plan"}
            </Button>
            <Button
              variant="outline"
              disabled={createPlan.isPending}
              onClick={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                tomorrow.setHours(11, 0, 0, 0);
                setSelectedDate(toDateInputValue(tomorrow));
                setSelectedHour("11:00");
                createPlan.mutate(tomorrow.toISOString());
              }}
            >
              Same time tomorrow
            </Button>
          </div>
          {success ? <p className="mt-4 rounded-xl bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">{success}</p> : null}
          {createPlan.isError ? <p className="mt-4 rounded-xl bg-rose-500/15 px-3 py-2 text-sm font-medium text-rose-700 dark:text-rose-300">Could not save plan. Please try another time.</p> : null}
        </Card>
      </div>
    </AppLayout>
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

const formatFullPlan = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));

export default ClientPlanPage;
