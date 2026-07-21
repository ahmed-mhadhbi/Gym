import React from "react";

export const AppLoader: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center px-4" role="status" aria-live="polite">
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/90 px-5 py-4 shadow-soft backdrop-blur-xl">
      <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-extrabold text-primaryForeground">
        G
        <span className="absolute inset-0 animate-ping rounded-2xl border border-primary opacity-25" />
      </span>
      <div>
        <p className="font-bold">Opening GymPro</p>
        <p className="text-sm text-mutedForeground">Preparing your workspace…</p>
      </div>
    </div>
  </div>
);
