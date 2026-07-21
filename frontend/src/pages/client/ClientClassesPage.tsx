import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest, getErrorMessage } from "../../services/api";
import { GymClass, User } from "../../types/models";

interface GymClassWithBookings extends GymClass {
  trainer?: User;
  bookings?: { id: string }[];
}

interface ClassesResponse {
  items: GymClassWithBookings[];
}

interface BookingItem {
  id: string;
  classId: string;
}

interface BookingsResponse {
  items: BookingItem[];
}

const ClientClassesPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [actionError, setActionError] = React.useState<string | null>(null);
  const classes = useQuery({
    queryKey: ["client-classes"],
    queryFn: () => apiRequest<ClassesResponse>("/classes?pageSize=50")
  });
  const bookings = useQuery({
    queryKey: ["client-bookings"],
    queryFn: () => apiRequest<BookingsResponse>("/bookings?pageSize=50")
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["client-classes"] });
    queryClient.invalidateQueries({ queryKey: ["client-bookings"] });
  };

  const bookClass = useMutation({
    mutationFn: (classId: string) =>
      apiRequest("/bookings", { method: "POST", body: JSON.stringify({ classId }) }),
    onSuccess: () => {
      setActionError(null);
      refresh();
    },
    onError: (error: unknown) => setActionError(getErrorMessage(error, "Could not book this class"))
  });

  const cancelBooking = useMutation({
    mutationFn: (bookingId: string) => apiRequest(`/bookings/${bookingId}`, { method: "DELETE" }),
    onSuccess: () => {
      setActionError(null);
      refresh();
    },
    onError: (error: unknown) => setActionError(getErrorMessage(error, "Could not cancel this booking"))
  });

  const items = classes.data?.items ?? [];
  const bookedByClass = new Map((bookings.data?.items ?? []).map((booking) => [booking.classId, booking]));
  const isBusy = bookClass.isPending || cancelBooking.isPending;

  return (
    <AppLayout title="Classes" subtitle="Book a coached session that fits your week" navItems={clientNav}>
      <div className="space-y-5">
        <Card className="overflow-hidden bg-[#11150e] text-white">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Coach-led energy</p>
              <h2 className="mt-2 max-w-xl text-3xl font-extrabold">Find a class. Reserve your spot. Show up strong.</h2>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
              <p className="text-xs text-white/45">Your bookings</p>
              <p className="mt-1 text-2xl font-extrabold text-primary">{bookings.data?.items.length ?? 0}</p>
            </div>
          </div>
        </Card>

        {actionError ? (
          <p role="alert" className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-700 dark:text-rose-300">
            {actionError}
          </p>
        ) : null}
        {classes.isError || bookings.isError ? (
          <Card className="border-amber-500/35 bg-amber-500/10">
            <CardTitle>Classes are temporarily unavailable</CardTitle>
            <CardDescription>Check your connection and try again in a moment.</CardDescription>
          </Card>
        ) : null}
        {classes.isLoading || bookings.isLoading ? <LoadingState label="Loading classes" /> : null}
        {!classes.isLoading && !classes.isError && !bookings.isError && items.length === 0 ? (
          <EmptyState title="No classes scheduled" description="New coach-led sessions will appear here as soon as they are published." />
        ) : null}

        <div className="grid gap-4 xl:grid-cols-2">
          {items.map((session) => {
            const booking = bookedByClass.get(session.id);
            const spots = Math.max(0, session.capacity - (session.bookings?.length ?? 0));
            const isFull = spots === 0;
            return (
              <Card key={session.id} className="transition duration-200 hover:-translate-y-0.5 hover:border-primary/35">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{session.name}</CardTitle>
                    <CardDescription>{formatClassTime(session.startTime)}</CardDescription>
                  </div>
                  <Badge variant={booking ? "success" : spots <= 4 ? "warning" : "info"}>
                    {booking ? "Booked" : `${spots} ${spots === 1 ? "spot" : "spots"}`}
                  </Badge>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-muted/45 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-mutedForeground">Trainer</p>
                    <p className="mt-1 text-sm font-bold">{session.trainer?.name ?? "GymPro coach"}</p>
                  </div>
                  <div className="rounded-2xl bg-muted/45 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-mutedForeground">Capacity</p>
                    <p className="mt-1 text-sm font-bold">{session.capacity} people</p>
                  </div>
                </div>
                {booking ? (
                  <Button
                    className="mt-4 w-full"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => cancelBooking.mutate(booking.id)}
                  >
                    {cancelBooking.isPending ? "Cancelling…" : "Cancel booking"}
                  </Button>
                ) : (
                  <Button className="mt-4 w-full" disabled={isBusy || isFull} onClick={() => bookClass.mutate(session.id)}>
                    {bookClass.isPending ? "Booking…" : isFull ? "Class full" : "Reserve my spot"}
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

const formatClassTime = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));

export default ClientClassesPage;
