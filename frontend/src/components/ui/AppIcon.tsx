import React from "react";

type IconName =
  | "home"
  | "crowd"
  | "plan"
  | "rewards"
  | "profile"
  | "members"
  | "payments"
  | "insights"
  | "more"
  | "classes"
  | "workouts"
  | "progress"
  | "partners"
  | "trainers"
  | "plans";

const paths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.6 12 3l9 7.6" />
      <path d="M5.5 9.5V21h13V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </>
  ),
  crowd: (
    <>
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M3.5 20a4.5 4.5 0 0 1 9 0" />
      <path d="M11.5 20a4.5 4.5 0 0 1 9 0" />
    </>
  ),
  plan: (
    <>
      <path d="M7 3v4" />
      <path d="M17 3v4" />
      <path d="M4 8h16" />
      <path d="M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
      <path d="m9 15 2 2 4-5" />
    </>
  ),
  rewards: (
    <>
      <path d="M12 15a6 6 0 1 0-6-6 6 6 0 0 0 6 6Z" />
      <path d="m8.5 14.2-1.2 6.3 4.7-2.7 4.7 2.7-1.2-6.3" />
      <path d="m10 9 1.3 1.3L14 7.7" />
    </>
  ),
  profile: (
    <>
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  members: (
    <>
      <path d="M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M2.5 21a6.5 6.5 0 0 1 13 0" />
      <path d="M17 11a3 3 0 1 0-1-5.8" />
      <path d="M17.5 15.5a5 5 0 0 1 4 5.5" />
    </>
  ),
  payments: (
    <>
      <path d="M4 7h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
      <path d="M3 11h18" />
      <path d="M7 16h4" />
    </>
  ),
  insights: (
    <>
      <path d="M4 19V9" />
      <path d="M10 19V5" />
      <path d="M16 19v-7" />
      <path d="M22 19H2" />
    </>
  ),
  more: (
    <>
      <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <path d="M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <path d="M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </>
  ),
  classes: (
    <>
      <path d="M6 4h12v16H6z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </>
  ),
  workouts: (
    <>
      <path d="M5 12H3" />
      <path d="M21 12h-2" />
      <path d="M7 8v8" />
      <path d="M17 8v8" />
      <path d="M7 12h10" />
      <path d="M4 9v6" />
      <path d="M20 9v6" />
    </>
  ),
  progress: (
    <>
      <path d="m4 18 5-5 4 4 7-9" />
      <path d="M4 21h16" />
      <path d="M18 8h2v2" />
    </>
  ),
  partners: (
    <>
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M4 20a4 4 0 0 1 8 0" />
      <path d="M12 20a4 4 0 0 1 8 0" />
      <path d="M11 14h2" />
    </>
  ),
  trainers: (
    <>
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      <path d="M8 18h8" />
    </>
  ),
  plans: (
    <>
      <path d="M7 4h10" />
      <path d="M6 8h12" />
      <path d="M5 12h14" />
      <path d="M6 16h12" />
      <path d="M8 20h8" />
    </>
  )
};

export const AppIcon: React.FC<{ name: IconName; className?: string }> = ({ name, className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className ?? "h-5 w-5"}
  >
    {paths[name]}
  </svg>
);
