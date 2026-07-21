import React from "react";
import type { User } from "../types/models";
import { authService } from "../services/auth";
import { getDemoUser, getDemoUserFromToken } from "../services/demo";
import type { ApiError } from "../services/api";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: { name: string; email: string; password: string; phone?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    const demoUser = getDemoUserFromToken(token);
    if (demoUser) {
      setUser(demoUser);
      setLoading(false);
      return;
    }

    authService
      .me()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("gympro:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("gympro:unauthorized", handleUnauthorized);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const result = await authService.login(email, password);
      localStorage.setItem("token", result.token);
      setUser(result.user);
    } catch (error: unknown) {
      const demoUser = getDemoUser(email, password);
      if (!demoUser || (error as ApiError).status === 401) throw error;
      localStorage.setItem("token", `demo:${demoUser.role}`);
      setUser(demoUser);
    }
  };

  const register = async (payload: { name: string; email: string; password: string; phone?: string }) => {
    const result = await authService.register(payload);
    localStorage.setItem("token", result.token);
    setUser(result.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
