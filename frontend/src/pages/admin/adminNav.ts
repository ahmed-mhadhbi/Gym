import { NavItem } from "../../components/layout/Sidebar";
import { AppIcon } from "../../components/ui/AppIcon";
import React from "react";

export const adminNav: NavItem[] = [
  { label: "Dashboard", path: "/admin", icon: React.createElement(AppIcon, { name: "home" }) },
  { label: "Members", path: "/admin/members", icon: React.createElement(AppIcon, { name: "members" }) },
  { label: "Payments", path: "/admin/payments", icon: React.createElement(AppIcon, { name: "payments" }) },
  { label: "Insights", path: "/admin/attendance", icon: React.createElement(AppIcon, { name: "insights" }) },
  { label: "Profile", path: "/profile", icon: React.createElement(AppIcon, { name: "profile" }) },
  { label: "Plans", path: "/admin/plans", icon: React.createElement(AppIcon, { name: "plans" }) },
  { label: "Classes", path: "/admin/classes", icon: React.createElement(AppIcon, { name: "classes" }) },
  { label: "Trainers", path: "/admin/trainers", icon: React.createElement(AppIcon, { name: "trainers" }) }
];
