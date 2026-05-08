import React from "react";
import { useTheme } from "../../hooks/useTheme";
import { Avatar } from "../ui/Avatar";
import { DropdownMenu, DropdownItem } from "../ui/DropdownMenu";
import { Switch } from "../ui/Switch";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export const Topbar: React.FC<TopbarProps> = ({ title, subtitle }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-30 -mx-4 flex items-center justify-between gap-3 border-b border-border/60 bg-background/92 px-4 py-3 backdrop-blur-xl sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-0">
      <div className="min-w-0">
        <h2 className="truncate text-[1.35rem] font-semibold leading-tight lg:text-2xl">{title}</h2>
        {subtitle && <p className="hidden text-sm text-mutedForeground sm:block">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-2 py-2 text-sm shadow-soft sm:px-3">
          <span className="hidden text-xs text-mutedForeground sm:inline">Theme</span>
          <Switch checked={theme === "dark"} onChange={toggleTheme} />
        </div>
        <DropdownMenu
          trigger={
            <div className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-2 py-2 shadow-soft sm:px-3">
              <Avatar name={user?.name ?? "Guest"} src={user?.profileImageUrl} size="sm" />
              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold">{user?.name ?? "Guest"}</p>
                <p className="text-xs text-mutedForeground">{user?.role ?? ""}</p>
              </div>
            </div>
          }
        >
          <DropdownItem onClick={() => navigate("/profile")}>Profile</DropdownItem>
          <DropdownItem onClick={logout}>Logout</DropdownItem>
        </DropdownMenu>
      </div>
    </div>
  );
};
