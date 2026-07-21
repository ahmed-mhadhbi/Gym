import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { Member, Workout } from "../../types/models";

interface TrainerWorkout extends Workout {
  member?: Member;
}

const TrainerWorkoutsPage: React.FC = () => {
  const workouts = useQuery({
    queryKey: ["trainer-workouts"],
    queryFn: () => apiRequest<{ items: TrainerWorkout[] }>("/workouts?pageSize=50")
  });
  const items = workouts.data?.items ?? [];

  return (
    <AppLayout title="Workout Plans" subtitle="Training blocks you have assigned" navItems={trainerNav}>
      <div className="space-y-4">
        {workouts.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load workouts</CardTitle><CardDescription>Try again when the connection is restored.</CardDescription></Card> : null}
        {workouts.isLoading ? <LoadingState label="Loading workout plans" /> : null}
        {!workouts.isLoading && !workouts.isError && !items.length ? <EmptyState title="No workout plans" description="Assigned workouts will appear here." /> : null}
        {items.map((workout) => {
          const exercises = workout.exercises ?? [];
          const complete = exercises.filter((exercise) => exercise.completed).length;
          return (
            <Card key={workout.id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{workout.name}</CardTitle>
                <CardDescription>{workout.member?.user?.name ?? "Member"} · {new Date(workout.date).toLocaleDateString()}</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={complete === exercises.length && exercises.length ? "success" : "info"}>{complete}/{exercises.length} exercises</Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </AppLayout>
  );
};

export default TrainerWorkoutsPage;
