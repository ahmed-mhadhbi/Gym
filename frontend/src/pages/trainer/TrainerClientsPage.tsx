import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../../components/layout/AppLayout";
import { trainerNav } from "./trainerNav";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { EmptyState, LoadingState } from "../../components/smart/SmartGymUI";
import { apiRequest } from "../../services/api";
import { Member } from "../../types/models";

const TrainerClientsPage: React.FC = () => {
  const members = useQuery({
    queryKey: ["trainer-members"],
    queryFn: () => apiRequest<{ items: Member[] }>("/members?pageSize=100")
  });
  const items = members.data?.items ?? [];

  return (
    <AppLayout title="Member Roster" subtitle="Membership status and training access at a glance" navItems={trainerNav}>
      <div className="space-y-4">
        {members.isError ? <Card className="border-amber-500/35 bg-amber-500/10"><CardTitle>Could not load members</CardTitle><CardDescription>Try again when the connection is restored.</CardDescription></Card> : null}
        {members.isLoading ? <LoadingState label="Loading members" /> : null}
        {!members.isLoading && !members.isError && !items.length ? <EmptyState title="No members found" description="Active gym members will appear here." /> : null}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((member) => (
            <Card key={member.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={member.user?.name ?? "Member"} src={member.user?.profileImageUrl} />
                  <div className="min-w-0"><CardTitle className="truncate">{member.user?.name ?? "Member"}</CardTitle><CardDescription className="truncate">{member.user?.email ?? member.userId}</CardDescription></div>
                </div>
                <Badge variant={member.status === "ACTIVE" ? "success" : "warning"}>{member.status}</Badge>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-muted/40 p-3"><p className="text-xs text-mutedForeground">Plan</p><p className="mt-1 truncate font-bold">{member.membershipPlan?.name ?? "Membership"}</p></div>
                <div className="rounded-xl bg-muted/40 p-3"><p className="text-xs text-mutedForeground">Ends</p><p className="mt-1 font-bold">{new Date(member.endDate).toLocaleDateString()}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default TrainerClientsPage;
