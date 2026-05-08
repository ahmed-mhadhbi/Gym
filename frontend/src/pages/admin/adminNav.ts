import { NavItem } from "../../components/layout/Sidebar";

export const adminNav: NavItem[] = [
  { label: "Overview", path: "/admin", icon: "OV" },
  { label: "Members", path: "/admin/members", icon: "MB" },
  { label: "Plans", path: "/admin/plans", icon: "PL" },
  { label: "Payments", path: "/admin/payments", icon: "PM" },
  { label: "Classes", path: "/admin/classes", icon: "CL" },
  { label: "Trainers", path: "/admin/trainers", icon: "TR" },
  { label: "Attendance", path: "/admin/attendance", icon: "AT" }
];
