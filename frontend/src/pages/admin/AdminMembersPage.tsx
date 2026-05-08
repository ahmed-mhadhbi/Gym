import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { adminNav } from "./adminNav";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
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

  const { data, isLoading, isError } = useQuery({
    queryKey: ["members", search],
    queryFn: () => apiRequest<MembersResponse>(`/members?search=${encodeURIComponent(search)}`)
  });

  const members = data?.items ?? [];

  return (
    <AppLayout title="Members" subtitle="Manage memberships and status" navItems={adminNav}>
      <div className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <Input
            aria-label="Search members"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button>Add Member</Button>
          <Button variant="outline">Export CSV</Button>
        </div>

        {isError ? (
          <Card className="border-amber-500/40 bg-amber-500/10">
            <CardTitle>Could not load members</CardTitle>
            <CardDescription>Try again when the API is reachable.</CardDescription>
          </Card>
        ) : null}

        {isLoading ? <LoadingState label="Loading members" /> : null}

        {!isLoading && members.length === 0 ? (
          <EmptyState title="No members found" description="Try a different search or add your first member." actionLabel="Add Member" />
        ) : null}

        <div className="space-y-3 md:hidden">
          {members.map((member) => (
            <Card key={member.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{member.user?.name ?? "Member"}</CardTitle>
                  <CardDescription>{member.user?.email ?? member.userId}</CardDescription>
                </div>
                <Badge variant={member.status === "ACTIVE" ? "success" : "warning"}>{member.status}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-muted/35 p-3">
                  <p className="text-xs text-mutedForeground">Plan</p>
                  <p className="mt-1 font-semibold">{member.membershipPlan?.name ?? member.membershipPlanId}</p>
                </div>
                <div className="rounded-xl bg-muted/35 p-3">
                  <p className="text-xs text-mutedForeground">Ends</p>
                  <p className="mt-1 font-semibold">{new Date(member.endDate).toLocaleDateString()}</p>
                </div>
              </div>
              <Button className="mt-4 w-full" variant="outline">View member</Button>
            </Card>
          ))}
        </div>

        <div className="hidden overflow-x-auto rounded-2xl border border-border md:block">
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
