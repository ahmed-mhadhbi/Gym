import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { useAuth } from "../../hooks/useAuth";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { authService } from "../../services/auth";
import { getErrorMessage } from "../../services/api";
import { adminNav } from "../admin/adminNav";
import { trainerNav } from "../trainer/trainerNav";
import { clientNav } from "../client/clientNav";

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const nav = user?.role === "ADMIN" ? adminNav : user?.role === "TRAINER" ? trainerNav : clientNav;
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [message, setMessage] = React.useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handlePasswordChange = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage({ type: "success", text: "Your password was updated successfully" });
    } catch (error: unknown) {
      setMessage({ type: "error", text: getErrorMessage(error, "Could not update password") });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppLayout title="Profile & Security" subtitle="Your identity and sign-in settings" navItems={nav}>
      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <Card className="relative overflow-hidden bg-[#11150e] text-white">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[34px] border-primary/10" />
          <div className="relative">
            <Avatar name={user?.name ?? "GymPro user"} src={user?.profileImageUrl} size="lg" />
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{user?.role ?? "Member"} account</p>
            <h2 className="mt-2 text-3xl font-extrabold">{user?.name ?? "GymPro user"}</h2>
            <p className="mt-1 text-sm text-white/50">{user?.email}</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-white/40">Status</p>
                <p className="mt-2 flex items-center gap-2 text-sm font-bold"><span className="h-2 w-2 rounded-full bg-primary" /> Active</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-white/40">Workspace</p>
                <p className="mt-2 text-sm font-bold capitalize">{user?.role?.toLowerCase()}</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardTitle>Account details</CardTitle>
            <CardDescription>These details are managed by your gym administrator.</CardDescription>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-name" className="text-sm font-bold">Full name</label>
                <Input id="profile-name" className="mt-2" value={user?.name ?? ""} readOnly />
              </div>
              <div>
                <label htmlFor="profile-email" className="text-sm font-bold">Email address</label>
                <Input id="profile-email" className="mt-2" value={user?.email ?? ""} readOnly />
              </div>
            </div>
          </Card>

          <Card>
            <CardTitle>Change password</CardTitle>
            <CardDescription>Use at least eight characters and avoid reusing an old password.</CardDescription>
            <form className="mt-5 space-y-4" onSubmit={handlePasswordChange}>
              <div>
                <label htmlFor="current-password" className="text-sm font-bold">Current password</label>
                <Input
                  id="current-password"
                  className="mt-2"
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="new-password" className="text-sm font-bold">New password</label>
                  <Input
                    id="new-password"
                    className="mt-2"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="confirm-password" className="text-sm font-bold">Confirm password</label>
                  <Input
                    id="confirm-password"
                    className="mt-2"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                  />
                </div>
              </div>
              {message ? (
                <p
                  role={message.type === "error" ? "alert" : "status"}
                  className={
                    message.type === "success"
                      ? "rounded-xl bg-emerald-500/12 px-3 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
                      : "rounded-xl bg-rose-500/12 px-3 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-300"
                  }
                >
                  {message.text}
                </p>
              ) : null}
              <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? "Updating…" : "Update password"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
