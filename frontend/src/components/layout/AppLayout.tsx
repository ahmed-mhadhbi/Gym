import React from "react";
import { Sidebar, NavItem } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileNav } from "./MobileNav";

interface AppLayoutProps {
  title: string;
  subtitle?: string;
  navItems: NavItem[];
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ title, subtitle, navItems, children }) => {
  return (
    <div className="flex min-h-screen gap-6 p-6">
      <Sidebar items={navItems} />
      <main className="flex-1">
        <div className="flex flex-col gap-6">
          <Topbar title={title} subtitle={subtitle} />
          <MobileNav items={navItems} />
          <div className="rounded-3xl border border-border bg-card/80 p-6 shadow-soft">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
