import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NavItem } from "./Sidebar";
import { AppIcon } from "../ui/AppIcon";
import { cn } from "../ui/utils";

export const MobileNav: React.FC<{ items: NavItem[] }> = ({ items }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const location = useLocation();
  const primaryItems = items.slice(0, 4);
  const moreItems = items.slice(4);
  const isMoreActive = moreItems.some((item) =>
    item.path === "/profile" ? location.pathname === item.path : location.pathname.startsWith(item.path)
  );

  React.useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="lg:hidden">
      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-card/92 px-3 pb-[calc(env(safe-area-inset-bottom)+0.55rem)] pt-2 shadow-[0_-18px_45px_-32px_rgba(15,23,42,0.9)] backdrop-blur-xl">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {primaryItems.map((item) => (
            <MobileNavLink key={item.path} item={item} />
          ))}
          <button
            type="button"
            aria-label="Open all navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-bold transition min-[390px]:text-[11px]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isMoreActive ? "bg-primary text-primaryForeground" : "text-mutedForeground hover:bg-muted"
            )}
          >
            <AppIcon name="more" className="h-5 w-5" />
            <span>More</span>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="fixed inset-0 z-50" role="presentation">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 h-full w-full bg-slate-950/55 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            className="absolute inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] rounded-[1.75rem] border border-border bg-card p-4 shadow-[0_30px_90px_-25px_rgba(0,0,0,0.75)]"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mutedForeground">GymPro</p>
                <h2 id="mobile-menu-title" className="text-xl font-bold">All destinations</h2>
              </div>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-xl font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {moreItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-16 items-center gap-3 rounded-2xl border p-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive ? "border-primary bg-primary text-primaryForeground" : "border-border bg-muted/35 hover:bg-muted"
                    )
                  }
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-card/55">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

const MobileNavLink: React.FC<{ item: NavItem }> = ({ item }) => (
  <NavLink
    to={item.path}
    end={item.path === "/client" || item.path === "/admin" || item.path === "/trainer"}
    className={({ isActive }) =>
      cn(
        "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-bold transition min-[390px]:text-[11px]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive ? "bg-primary text-primaryForeground" : "text-mutedForeground hover:bg-muted"
      )
    }
  >
    <span className="flex h-5 w-5 items-center justify-center text-base">{item.icon}</span>
    <span className="max-w-full whitespace-nowrap">{item.label}</span>
  </NavLink>
);
