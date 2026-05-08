import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { Attendance } from "../../types/models";

interface AttendanceResponse {
  items: Attendance[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminAttendancePage: React.FC = () => {
  const { data } = useQuery({
    queryKey: ["attendance"],
    queryFn: () => apiRequest<AttendanceResponse>("/attendance")
  });

  const attendance = data?.items ?? [];

  return (
    <AppLayout title="Attendance" subtitle="Daily check-ins and QR logs" navItems={adminNav}>
      <div className="overflow-x-auto rounded-2xl border border-border">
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
    </AppLayout>
  );
};

export default AdminAttendancePage;
