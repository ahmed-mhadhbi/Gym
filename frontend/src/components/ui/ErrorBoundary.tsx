import React from "react";
import { Button } from "./Button";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-[1.75rem] border border-border bg-card p-7 text-center shadow-soft">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary font-extrabold text-primaryForeground">G</span>
          <h1 className="mt-5 text-2xl font-extrabold">GymPro needs a quick reset</h1>
          <p className="mt-2 text-sm leading-6 text-mutedForeground">Your data is safe. Reload the workspace to continue.</p>
          <Button className="mt-6 w-full" onClick={() => window.location.reload()}>Reload GymPro</Button>
        </div>
      </main>
    );
  }
}
