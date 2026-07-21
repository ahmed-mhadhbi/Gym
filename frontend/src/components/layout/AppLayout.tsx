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
    <div className="min-h-screen pb-24 lg:flex lg:gap-5 lg:p-4 lg:pb-4 xl:gap-7 xl:p-7">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[70] -translate-y-20 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primaryForeground transition focus:translate-y-0"
      >
        Skip to content
      </a>
      <Sidebar items={navItems} />
      <main id="main-content" className="min-w-0 flex-1" tabIndex={-1}>
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 pb-6 pt-2 sm:px-5 lg:gap-5 lg:p-0">
          <Topbar title={title} subtitle={subtitle} />
          <MobileNav items={navItems} />
          <div className="page-enter lg:rounded-[1.8rem] lg:border lg:border-border/75 lg:bg-card/45 lg:p-5 lg:shadow-soft lg:backdrop-blur-xl xl:p-7">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
