import { apiRequest } from "./api";
import { User } from "../types/models";

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  login: (email: string, password: string) =>
    apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),
  register: (payload: { name: string; email: string; password: string; role: string; phone?: string }) =>
    apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  me: () => apiRequest<{ user: User }>("/auth/me"),
  changePassword: (currentPassword: string, newPassword: string) =>
    apiRequest<{ message: string }>("/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword, newPassword })
    })
};
