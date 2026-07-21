import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Avatar } from "../ui/Avatar";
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
  const { user } = useAuth();
  const roleLabel =
    user?.role === "ADMIN" ? "Owner workspace" : user?.role === "TRAINER" ? "Coach workspace" : "Member workspace";

  return (
    <aside className="hidden lg:flex lg:w-[17rem] lg:shrink-0 lg:flex-col xl:w-72">
      <div className="sticky top-4 flex h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#11150e] p-4 text-white shadow-[0_30px_80px_-45px_rgba(0,0,0,0.9)] xl:top-7 xl:h-[calc(100vh-3.5rem)] xl:p-5">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-primaryForeground shadow-[0_12px_30px_-14px_hsl(var(--primary))]">
            G
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#11150e] bg-violet-400" />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-extrabold tracking-[-0.04em]">{title}</p>
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">{roleLabel}</p>
          </div>
        </div>
        <div className="mx-2 my-4 h-px bg-white/10" />
        <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">Navigate</p>
        <nav aria-label="Primary navigation" className="scrollbar-hidden flex-1 space-y-1 overflow-y-auto pr-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/client" || item.path === "/admin" || item.path === "/trainer"}
              className={({ isActive }) =>
                cn(
                  "group flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition duration-200",
                  isActive
                    ? "bg-primary text-primaryForeground shadow-[0_12px_28px_-18px_hsl(var(--primary))]"
                    : "text-white/55 hover:bg-white/[0.07] hover:text-white"
                )
              }
            >
              <span className="flex h-5 w-5 items-center justify-center text-base transition group-hover:scale-105">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.045] p-3.5">
          <div className="flex items-center gap-3">
            <Avatar name={user?.name ?? "GymPro user"} src={user?.profileImageUrl} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-white">{user?.name ?? "GymPro user"}</p>
              <p className="truncate text-xs text-white/40">{user?.email ?? ""}</p>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" title="Online" />
          </div>
        </div>
      </div>
    </aside>
  );
};
