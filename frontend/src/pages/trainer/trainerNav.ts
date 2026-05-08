import { NavItem } from "../../components/layout/Sidebar";
import { AppIcon } from "../../components/ui/AppIcon";
import React from "react";

export const trainerNav: NavItem[] = [
  { label: "Home", path: "/trainer", icon: React.createElement(AppIcon, { name: "home" }) },
  { label: "Clients", path: "/trainer/clients", icon: React.createElement(AppIcon, { name: "members" }) },
  { label: "Classes", path: "/trainer/classes", icon: React.createElement(AppIcon, { name: "classes" }) },
  { label: "Workouts", path: "/trainer/workouts", icon: React.createElement(AppIcon, { name: "workouts" }) },
  { label: "Profile", path: "/profile", icon: React.createElement(AppIcon, { name: "profile" }) }
];
