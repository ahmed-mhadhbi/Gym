import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { useAuth } from "../../hooks/useAuth";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { adminNav } from "../admin/adminNav";
import { trainerNav } from "../trainer/trainerNav";
import { clientNav } from "../client/clientNav";

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const nav = user?.role === "ADMIN" ? adminNav : user?.role === "TRAINER" ? trainerNav : clientNav;

  return (
    <AppLayout title="Profile" subtitle="Manage your account settings" navItems={nav}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <h3 className="text-lg font-semibold">Profile details</h3>
          <div>
            <label className="text-xs font-semibold text-mutedForeground">Name</label>
            <Input value={user?.name ?? ""} readOnly />
          </div>
          <div>
            <label className="text-xs font-semibold text-mutedForeground">Email</label>
            <Input value={user?.email ?? ""} readOnly />
          </div>
          <div>
            <label className="text-xs font-semibold text-mutedForeground">Role</label>
            <Input value={user?.role ?? ""} readOnly />
          </div>
        </div>
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <h3 className="text-lg font-semibold">Change password</h3>
          <div>
            <label className="text-xs font-semibold text-mutedForeground">Current password</label>
            <Input type="password" placeholder="********" />
          </div>
          <div>
            <label className="text-xs font-semibold text-mutedForeground">New password</label>
            <Input type="password" placeholder="New secure password" />
          </div>
          <Button className="w-full sm:w-auto">Update password</Button>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
