import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import { Role } from "./types/models";
import { AppLoader } from "./components/ui/AppLoader";

const LoginPage = React.lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = React.lazy(() => import("./pages/auth/RegisterPage"));
const UnauthorizedPage = React.lazy(() => import("./pages/shared/UnauthorizedPage"));
const ProfilePage = React.lazy(() => import("./pages/shared/ProfilePage"));

const AdminDashboardPage = React.lazy(() => import("./pages/admin/AdminDashboardPage"));
const AdminMembersPage = React.lazy(() => import("./pages/admin/AdminMembersPage"));
const AdminPlansPage = React.lazy(() => import("./pages/admin/AdminPlansPage"));
const AdminPaymentsPage = React.lazy(() => import("./pages/admin/AdminPaymentsPage"));
const AdminClassesPage = React.lazy(() => import("./pages/admin/AdminClassesPage"));
const AdminTrainersPage = React.lazy(() => import("./pages/admin/AdminTrainersPage"));
const AdminAttendancePage = React.lazy(() => import("./pages/admin/AdminAttendancePage"));

const TrainerDashboardPage = React.lazy(() => import("./pages/trainer/TrainerDashboardPage"));
const TrainerClientsPage = React.lazy(() => import("./pages/trainer/TrainerClientsPage"));
const TrainerClassesPage = React.lazy(() => import("./pages/trainer/TrainerClassesPage"));
const TrainerWorkoutsPage = React.lazy(() => import("./pages/trainer/TrainerWorkoutsPage"));

const ClientDashboardPage = React.lazy(() => import("./pages/client/ClientDashboardPage"));
const ClientCrowdPage = React.lazy(() => import("./pages/client/ClientCrowdPage"));
const ClientPlanPage = React.lazy(() => import("./pages/client/ClientPlanPage"));
const ClientRewardsPage = React.lazy(() => import("./pages/client/ClientRewardsPage"));
const ClientClassesPage = React.lazy(() => import("./pages/client/ClientClassesPage"));
const ClientWorkoutsPage = React.lazy(() => import("./pages/client/ClientWorkoutsPage"));
const ClientProgressPage = React.lazy(() => import("./pages/client/ClientProgressPage"));
const ClientPartnersPage = React.lazy(() => import("./pages/client/ClientPartnersPage"));

interface ProtectedPage {
  path: string;
  roles: Role[];
  Component: React.LazyExoticComponent<React.ComponentType>;
}

const protectedPages: ProtectedPage[] = [
  { path: "/admin", roles: ["ADMIN"], Component: AdminDashboardPage },
  { path: "/admin/members", roles: ["ADMIN"], Component: AdminMembersPage },
  { path: "/admin/plans", roles: ["ADMIN"], Component: AdminPlansPage },
  { path: "/admin/payments", roles: ["ADMIN"], Component: AdminPaymentsPage },
  { path: "/admin/classes", roles: ["ADMIN"], Component: AdminClassesPage },
  { path: "/admin/trainers", roles: ["ADMIN"], Component: AdminTrainersPage },
  { path: "/admin/attendance", roles: ["ADMIN"], Component: AdminAttendancePage },
  { path: "/trainer", roles: ["TRAINER"], Component: TrainerDashboardPage },
  { path: "/trainer/clients", roles: ["TRAINER"], Component: TrainerClientsPage },
  { path: "/trainer/classes", roles: ["TRAINER"], Component: TrainerClassesPage },
  { path: "/trainer/workouts", roles: ["TRAINER"], Component: TrainerWorkoutsPage },
  { path: "/client", roles: ["CLIENT"], Component: ClientDashboardPage },
  { path: "/client/crowd", roles: ["CLIENT"], Component: ClientCrowdPage },
  { path: "/client/plan", roles: ["CLIENT"], Component: ClientPlanPage },
  { path: "/client/rewards", roles: ["CLIENT"], Component: ClientRewardsPage },
  { path: "/client/classes", roles: ["CLIENT"], Component: ClientClassesPage },
  { path: "/client/workouts", roles: ["CLIENT"], Component: ClientWorkoutsPage },
  { path: "/client/progress", roles: ["CLIENT"], Component: ClientProgressPage },
  { path: "/client/partners", roles: ["CLIENT"], Component: ClientPartnersPage },
  { path: "/profile", roles: ["ADMIN", "TRAINER", "CLIENT"], Component: ProfilePage }
];

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <React.Suspense fallback={<AppLoader />}>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        {protectedPages.map(({ path, roles, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <ProtectedRoute roles={roles}>
                <Component />
              </ProtectedRoute>
            }
          />
        ))}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>
    </React.Suspense>
  );
};

const HomeRedirect: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) return <AppLoader />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user.role === "TRAINER") return <Navigate to="/trainer" replace />;
  return <Navigate to="/client" replace />;
};

const PublicOnlyRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <AppLoader />;
  return user ? <Navigate to="/" replace /> : <>{children}</>;
};

export default App;
