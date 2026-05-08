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
    <div className="min-h-screen pb-24 lg:flex lg:gap-6 lg:p-6 lg:pb-6">
      <Sidebar items={navItems} />
      <main className="min-w-0 flex-1">
        <div className="flex flex-col gap-4 px-4 pb-6 pt-3 sm:px-5 lg:gap-6 lg:p-0">
          <Topbar title={title} subtitle={subtitle} />
          <MobileNav items={navItems} />
          <div className="lg:rounded-3xl lg:border lg:border-border lg:bg-card/70 lg:p-6 lg:shadow-soft lg:backdrop-blur">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
