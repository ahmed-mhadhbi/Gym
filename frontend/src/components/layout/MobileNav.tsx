import React from "react";
import { NavLink } from "react-router-dom";
import { NavItem } from "./Sidebar";
import { cn } from "../ui/utils";

export const MobileNav: React.FC<{ items: NavItem[] }> = ({ items }) => {
  const mobileItems = items.slice(0, 5);

  return (
    <div className="lg:hidden">
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.55rem)] pt-2 shadow-[0_-16px_40px_-28px_rgba(15,23,42,0.9)] backdrop-blur-xl">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {mobileItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/client" || item.path === "/admin" || item.path === "/trainer"}
            className={({ isActive }) =>
              cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-semibold transition min-[390px]:text-[11px]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive ? "bg-primary text-primaryForeground shadow-soft" : "text-mutedForeground hover:bg-muted"
              )
            }
          >
            <span className="flex h-5 w-5 items-center justify-center text-base">{item.icon}</span>
            <span className="max-w-full whitespace-nowrap">{item.label}</span>
          </NavLink>
        ))}
        </div>
      </nav>
    </div>
  );
};
