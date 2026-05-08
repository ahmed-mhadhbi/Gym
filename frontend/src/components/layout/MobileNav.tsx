import React from "react";
import { NavLink } from "react-router-dom";
import { NavItem } from "./Sidebar";
import { cn } from "../ui/utils";

export const MobileNav: React.FC<{ items: NavItem[] }> = ({ items }) => {
  return (
    <div className="lg:hidden">
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-border bg-card/80 p-3 scrollbar-hidden">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex min-w-max items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition",
                isActive ? "bg-primary text-primaryForeground" : "bg-muted text-mutedForeground"
              )
            }
          >
            {item.icon} {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};
