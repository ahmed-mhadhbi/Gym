import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { apiRequest } from "../../services/api";
import { useQuery } from "@tanstack/react-query";
import { Member } from "../../types/models";

interface MembersResponse {
  items: Member[];
  total: number;
  page: number;
  pageSize: number;
}

const AdminMembersPage: React.FC = () => {
  const [search, setSearch] = React.useState("");

  const { data } = useQuery({
    queryKey: ["members", search],
    queryFn: () => apiRequest<MembersResponse>(`/members?search=${encodeURIComponent(search)}`)
  });

  const members = data?.items ?? [];

  return (
    <AppLayout title="Members" subtitle="Manage memberships and status" navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
          <Button>Add Member</Button>
          <Button variant="outline">Export CSV</Button>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="min-w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Ends</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{member.user?.name ?? "Member"}</div>
                    <div className="text-xs text-mutedForeground">{member.user?.email ?? member.userId}</div>
                  </td>
                  <td className="px-4 py-3">{member.membershipPlan?.name ?? member.membershipPlanId}</td>
                  <td className="px-4 py-3">
                    <Badge variant={member.status === "ACTIVE" ? "success" : "warning"}>{member.status}</Badge>
                  </td>
                  <td className="px-4 py-3">{new Date(member.endDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost">View</Button>
                  </td>
                </tr>
              ))}
              {members.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-mutedForeground">
                    No members found yet.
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

export default AdminMembersPage;
