import React from "react";
import { useTheme } from "../../hooks/useTheme";
import { Avatar } from "../ui/Avatar";
import { DropdownMenu, DropdownItem } from "../ui/DropdownMenu";
import { Switch } from "../ui/Switch";
import { useAuth } from "../../hooks/useAuth";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export const Topbar: React.FC<TopbarProps> = ({ title, subtitle }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        {subtitle && <p className="text-sm text-mutedForeground">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full bg-card px-3 py-2 text-sm shadow-soft">
          <span className="text-xs text-mutedForeground">Theme</span>
          <Switch checked={theme === "dark"} onChange={toggleTheme} />
        </div>
        <DropdownMenu
          trigger={
            <div className="flex items-center gap-3 rounded-full bg-card px-3 py-2 shadow-soft">
              <Avatar name={user?.name ?? "Guest"} src={user?.profileImageUrl} size="sm" />
              <div className="text-left">
                <p className="text-sm font-semibold">{user?.name ?? "Guest"}</p>
                <p className="text-xs text-mutedForeground">{user?.role ?? ""}</p>
              </div>
            </div>
          }
        >
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem onClick={logout}>Logout</DropdownItem>
        </DropdownMenu>
      </div>
    </div>
  );
};
