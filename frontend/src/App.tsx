import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminMembersPage from "./pages/admin/AdminMembersPage";
import AdminPlansPage from "./pages/admin/AdminPlansPage";
import AdminPaymentsPage from "./pages/admin/AdminPaymentsPage";
import AdminClassesPage from "./pages/admin/AdminClassesPage";
import AdminTrainersPage from "./pages/admin/AdminTrainersPage";
import AdminAttendancePage from "./pages/admin/AdminAttendancePage";
import TrainerDashboardPage from "./pages/trainer/TrainerDashboardPage";
import TrainerClientsPage from "./pages/trainer/TrainerClientsPage";
import TrainerClassesPage from "./pages/trainer/TrainerClassesPage";
import TrainerWorkoutsPage from "./pages/trainer/TrainerWorkoutsPage";
import ClientDashboardPage from "./pages/client/ClientDashboardPage";
import ClientCrowdPage from "./pages/client/ClientCrowdPage";
import ClientPlanPage from "./pages/client/ClientPlanPage";
import ClientRewardsPage from "./pages/client/ClientRewardsPage";
import ClientClassesPage from "./pages/client/ClientClassesPage";
import ClientWorkoutsPage from "./pages/client/ClientWorkoutsPage";
import ClientProgressPage from "./pages/client/ClientProgressPage";
import ClientPartnersPage from "./pages/client/ClientPartnersPage";
import ProfilePage from "./pages/shared/ProfilePage";
import UnauthorizedPage from "./pages/shared/UnauthorizedPage";

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/members"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminMembersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/plans"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminPlansPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminPaymentsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/classes"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/trainers"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminTrainersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AdminAttendancePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/trainer"
        element={
          <ProtectedRoute roles={["TRAINER"]}>
            <TrainerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/trainer/clients"
        element={
          <ProtectedRoute roles={["TRAINER"]}>
            <TrainerClientsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/trainer/classes"
        element={
          <ProtectedRoute roles={["TRAINER"]}>
            <TrainerClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/trainer/workouts"
        element={
          <ProtectedRoute roles={["TRAINER"]}>
            <TrainerWorkoutsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/client"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/crowd"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientCrowdPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/plan"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientPlanPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/rewards"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientRewardsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/classes"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientClassesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/partners"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientPartnersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/workouts"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientWorkoutsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/progress"
        element={
          <ProtectedRoute roles={["CLIENT"]}>
            <ClientProgressPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute roles={["ADMIN", "TRAINER", "CLIENT"]}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
    </Routes>
  );
};

const HomeRedirect: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user.role === "TRAINER") return <Navigate to="/trainer" replace />;
  return <Navigate to="/client" replace />;
};

export default App;
