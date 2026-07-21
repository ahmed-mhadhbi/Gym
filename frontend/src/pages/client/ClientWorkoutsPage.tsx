import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { Workout } from "../../types/models";

interface WorkoutsResponse {
  items: Workout[];
}

const ClientWorkoutsPage: React.FC = () => {
  const [openWorkoutId, setOpenWorkoutId] = React.useState<string | null>(null);
  const workouts = useQuery({
    queryKey: ["client-workouts"],
    queryFn: () => apiRequest<WorkoutsResponse>("/workouts?pageSize=50")
  });

  const items = workouts.data?.items ?? [];
  const totalExercises = items.reduce((total, workout) => total + (workout.exercises?.length ?? 0), 0);
  const completedExercises = items.reduce(
    (total, workout) => total + (workout.exercises?.filter((exercise) => exercise.completed).length ?? 0),
    0
  );
  const overallProgress = totalExercises ? Math.round((completedExercises / totalExercises) * 100) : 0;

  const openFirstWorkout = () => {
    const first = items[0];
    if (!first) return;
    setOpenWorkoutId(first.id);
    window.setTimeout(() => document.getElementById(`workout-${first.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 0);
  };

  return (
    <AppLayout title="Workouts" subtitle="Your current training blocks and exercise details" navItems={clientNav}>
      <div className="space-y-5">
        <Card className="overflow-hidden bg-[#11150e] text-white">
          <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Current program</p>
              <h2 className="mt-2 max-w-xl text-3xl font-extrabold">
                {items.length ? `${items.length} ${items.length === 1 ? "workout" : "workouts"} ready for you.` : "Your next program starts here."}
              </h2>
              <p className="mt-2 text-sm text-white/50">{completedExercises} of {totalExercises} exercises completed</p>
            </div>
            <Button onClick={openFirstWorkout} disabled={!items.length}>Open next workout</Button>
          </div>
          <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${overallProgress}%` }} />
          </div>
        </Card>

        {workouts.isError ? (
          <Card className="border-amber-500/35 bg-amber-500/10">
            <CardTitle>Could not load workouts</CardTitle>
            <CardDescription>Reconnect to GymPro and try again.</CardDescription>
          </Card>
        ) : null}
        {workouts.isLoading ? <LoadingState label="Loading your workout plan" /> : null}
        {!workouts.isLoading && !workouts.isError && items.length === 0 ? (
          <EmptyState title="No workouts assigned" description="Your trainer's next program will appear here automatically." />
        ) : null}

        <div className="space-y-3">
          {items.map((workout) => {
            const exercises = workout.exercises ?? [];
            const completed = exercises.filter((exercise) => exercise.completed).length;
            const progress = exercises.length ? Math.round((completed / exercises.length) * 100) : 0;
            const isOpen = openWorkoutId === workout.id;
            return (
              <Card key={workout.id} id={`workout-${workout.id}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{workout.name}</CardTitle>
                    <CardDescription>{workout.description || formatWorkoutDate(workout.date)}</CardDescription>
                  </div>
                  <Badge variant={progress === 100 ? "success" : "info"}>{progress}%</Badge>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                </div>
                {isOpen ? (
                  <div className="mt-4 space-y-2 border-t border-border pt-4">
                    {exercises.length ? (
                      exercises.map((exercise, index) => (
                        <div key={exercise.id} className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-xl bg-muted/40 p-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-card text-xs font-extrabold">{index + 1}</span>
                          <div>
                            <p className="text-sm font-bold">{exercise.name}</p>
                            <p className="text-xs text-mutedForeground">{formatExercise(exercise.sets, exercise.reps, exercise.weight)}</p>
                          </div>
                          <Badge variant={exercise.completed ? "success" : "neutral"}>{exercise.completed ? "Done" : "Next"}</Badge>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-xl bg-muted/35 p-3 text-sm text-mutedForeground">Exercise details have not been added yet.</p>
                    )}
                  </div>
                ) : null}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-sm text-mutedForeground">{completed} of {exercises.length} complete</p>
                  <Button variant="outline" aria-expanded={isOpen} onClick={() => setOpenWorkoutId(isOpen ? null : workout.id)}>
                    {isOpen ? "Hide exercises" : "View exercises"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

const formatWorkoutDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric" }).format(new Date(value));

const formatExercise = (sets?: number, reps?: number, weight?: number) => {
  const parts = [sets ? `${sets} sets` : null, reps ? `${reps} reps` : null, weight ? `${weight} kg` : null].filter(Boolean);
  return parts.length ? parts.join(" · ") : "Details from your coach";
};

export default ClientWorkoutsPage;
