import { NavItem } from "../../components/layout/Sidebar";
import { AppIcon } from "../../components/ui/AppIcon";
import React from "react";

export const clientNav: NavItem[] = [
  { label: "Home", path: "/client", icon: React.createElement(AppIcon, { name: "home" }) },
  { label: "Crowd", path: "/client/crowd", icon: React.createElement(AppIcon, { name: "crowd" }) },
  { label: "Plan", path: "/client/plan", icon: React.createElement(AppIcon, { name: "plan" }) },
  { label: "Rewards", path: "/client/rewards", icon: React.createElement(AppIcon, { name: "rewards" }) },
  { label: "Profile", path: "/profile", icon: React.createElement(AppIcon, { name: "profile" }) },
  { label: "Workouts", path: "/client/workouts", icon: React.createElement(AppIcon, { name: "workouts" }) },
  { label: "Progress", path: "/client/progress", icon: React.createElement(AppIcon, { name: "progress" }) },
  { label: "Partners", path: "/client/partners", icon: React.createElement(AppIcon, { name: "partners" }) },
  { label: "Classes", path: "/client/classes", icon: React.createElement(AppIcon, { name: "classes" }) }
];
