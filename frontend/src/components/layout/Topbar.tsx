import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../hooks/useAuth";
import { Avatar } from "../ui/Avatar";
import { DropdownMenu, DropdownItem } from "../ui/DropdownMenu";
import { Switch } from "../ui/Switch";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export const Topbar: React.FC<TopbarProps> = ({ title, subtitle }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 -mx-4 flex min-h-16 items-center justify-between gap-3 border-b border-border/60 bg-background/90 px-4 py-2.5 backdrop-blur-xl sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:min-h-[4.5rem] lg:rounded-[1.35rem] lg:border lg:border-border/70 lg:bg-card/65 lg:px-5 lg:py-3 lg:shadow-soft lg:backdrop-blur-xl">
      <div className="min-w-0">
        <h1 className="truncate text-[1.35rem] font-bold leading-tight lg:text-2xl">{title}</h1>
        {subtitle ? <p className="hidden text-sm text-mutedForeground sm:block">{subtitle}</p> : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card/85 px-2 py-2 text-sm shadow-soft sm:px-3">
          <span aria-hidden="true" className="hidden text-xs font-bold text-mutedForeground sm:inline">
            {theme === "dark" ? "Dark" : "Light"}
          </span>
          <Switch
            label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            checked={theme === "dark"}
            onChange={toggleTheme}
          />
        </div>
        <DropdownMenu
          label="Account menu"
          trigger={
            <div className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card/85 px-2 py-1.5 shadow-soft sm:px-3">
              <Avatar name={user?.name ?? "Guest"} src={user?.profileImageUrl} size="sm" />
              <div className="hidden text-left sm:block">
                <p className="max-w-32 truncate text-sm font-bold">{user?.name ?? "Guest"}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-mutedForeground">{user?.role ?? ""}</p>
              </div>
              <span aria-hidden="true" className="hidden text-xs text-mutedForeground sm:block">⌄</span>
            </div>
          }
        >
          <DropdownItem onClick={() => navigate("/profile")}>Profile & security</DropdownItem>
          <DropdownItem onClick={logout}>Sign out</DropdownItem>
        </DropdownMenu>
      </div>
    </header>
  );
};
