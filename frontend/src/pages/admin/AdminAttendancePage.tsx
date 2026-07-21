import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { Attendance } from "../../types/models";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";

interface AttendanceResponse {
  items: Attendance[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminAttendancePage: React.FC = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["attendance"],
    queryFn: () => apiRequest<AttendanceResponse>("/attendance")
  });

  const attendance = data?.items ?? [];

  return (
    <AppLayout title="Attendance" subtitle="Daily check-ins and QR logs" navItems={adminNav}>
      <div className="space-y-4">
        {isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Could not load attendance</CardTitle>
            <CardDescription>Try again when the API is reachable.</CardDescription>
          </Card>
        ) : null}
        {isLoading ? <LoadingState label="Loading attendance" /> : null}
        {!isLoading && !isError && attendance.length === 0 ? (
          <EmptyState title="No attendance records" description="Check-ins will appear here as members enter the gym." />
        ) : null}
        <div className="space-y-3 md:hidden">
          {attendance.map((record) => (
            <Card key={record.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{new Date(record.checkInTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</CardTitle>
                  <CardDescription>{new Date(record.checkInTime).toLocaleDateString()}</CardDescription>
                </div>
                <Badge variant="info">{record.method}</Badge>
              </div>
              <div className="mt-4 rounded-xl bg-muted/35 p-3 text-sm">
                <p className="text-xs text-mutedForeground">Member</p>
                <p className="mt-1 font-semibold">{record.memberId.slice(0, 8)}</p>
              </div>
            </Card>
          ))}
        </div>
      <div className="hidden overflow-x-auto rounded-2xl border border-border md:block">
        <table className="min-w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th className="px-4 py-3">Attendance ID</th>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Method</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record.id} className="border-t border-border">
                <td className="px-4 py-3">{record.id.slice(0, 8)}</td>
                <td className="px-4 py-3">{record.memberId.slice(0, 6)}</td>
                <td className="px-4 py-3">{new Date(record.checkInTime).toLocaleString()}</td>
                <td className="px-4 py-3">{record.method}</td>
              </tr>
            ))}
            {attendance.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-mutedForeground">
                  No attendance records yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </div>
    </AppLayout>
  );
};

export default AdminAttendancePage;
