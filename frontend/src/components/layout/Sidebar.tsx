import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../ui/utils";

export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  items: NavItem[];
  title?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ items, title = "GymPro" }) => {
  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col">
      <div className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-card/80 p-6 shadow-soft">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-mutedForeground">{title}</p>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
        </div>
        <nav className="flex-1 space-y-2">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/client" || item.path === "/admin" || item.path === "/trainer"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-primary text-primaryForeground shadow-soft"
                    : "text-mutedForeground hover:bg-muted"
                )
              }
            >
              <span className="flex h-5 w-5 items-center justify-center text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-2xl bg-muted p-4 text-xs text-mutedForeground">
          Keep members active with smart reminders and personalized workout plans.
        </div>
      </div>
    </aside>
  );
};
