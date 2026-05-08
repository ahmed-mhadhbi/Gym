import React from "react";
import { Link } from "react-router-dom";

const UnauthorizedPage: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <h1 className="text-3xl font-semibold">Access denied</h1>
        <p className="mt-2 text-sm text-mutedForeground">
          You do not have permission to view this page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primaryForeground"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
