import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { StatCard } from "../../components/charts/StatCard";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { GymClass, Member, Workout } from "../../types/models";
import { useAuth } from "../../hooks/useAuth";

interface ListResponse<T> {
  items: T[];
}

const TrainerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const classes = useQuery({ queryKey: ["trainer-classes"], queryFn: () => apiRequest<ListResponse<GymClass>>("/classes?pageSize=50") });
  const workouts = useQuery({ queryKey: ["trainer-workouts"], queryFn: () => apiRequest<ListResponse<Workout>>("/workouts?pageSize=50") });
  const members = useQuery({ queryKey: ["trainer-members"], queryFn: () => apiRequest<ListResponse<Member>>("/members?pageSize=100") });
  const classItems = classes.data?.items ?? [];
  const workoutItems = workouts.data?.items ?? [];
  const activeMembers = (members.data?.items ?? []).filter((member) => member.status === "ACTIVE");
  const upcomingClasses = classItems.filter((session) => new Date(session.startTime) >= new Date()).slice(0, 4);
  const todayClasses = classItems.filter((session) => isToday(new Date(session.startTime))).length;
  const isLoading = classes.isLoading || workouts.isLoading || members.isLoading;

  return (
    <AppLayout title="Coach Overview" subtitle="Your clients, classes, and training focus" navItems={trainerNav}>
      <div className="space-y-5">
        <Card className="relative overflow-hidden bg-[#11150e] text-white">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[42px] border-primary/10" />
          <div className="relative max-w-2xl">
            <p className="text-sm text-white/50">Welcome back, {user?.name?.split(" ")[0] ?? "Coach"}</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Make today's sessions count.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">Your current coaching workload is organized below, with the next class always in view.</p>
          </div>
        </Card>

        {classes.isError || workouts.isError || members.isError ? (
          <Card className="border-amber-500/35 bg-amber-500/10">
            <CardTitle>Some coaching data is unavailable</CardTitle>
            <CardDescription>Reconnect to GymPro and the dashboard will refresh automatically.</CardDescription>
          </Card>
        ) : null}
        {isLoading ? <LoadingState label="Loading your coaching workspace" compact /> : null}

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Active Members" value={activeMembers.length} accent="primary" />
          <StatCard label="Today's Classes" value={todayClasses} accent="secondary" />
          <StatCard label="Workout Plans" value={workoutItems.length} accent="accent" />
        </div>

        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Upcoming classes</CardTitle>
              <CardDescription>Your next coach-led sessions.</CardDescription>
            </div>
            <Badge variant="info">{upcomingClasses.length} upcoming</Badge>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {upcomingClasses.length ? (
              upcomingClasses.map((session) => (
                <div key={session.id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/30 p-4">
                  <div>
                    <p className="font-bold">{session.name}</p>
                    <p className="mt-1 text-sm text-mutedForeground">{formatClassTime(session.startTime)}</p>
                  </div>
                  <span className="rounded-xl bg-card px-3 py-2 text-sm font-extrabold">{session.capacity}</span>
                </div>
              ))
            ) : (
              <div className="md:col-span-2">
                <EmptyState title="No upcoming classes" description="Your next scheduled class will appear here." />
              </div>
            )}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

const isToday = (date: Date) => {
  const today = new Date();
  return date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
};

const formatClassTime = (value: string) =>
  new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value));

export default TrainerDashboardPage;
