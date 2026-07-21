import type { Role, User } from "../types/models";

export const demoFallbackEnabled =
  import.meta.env.DEV && import.meta.env.VITE_ENABLE_DEMO_FALLBACK === "true";

const demoAccounts: Record<string, { id: string; name: string; role: Role }> = {
  "admin@gympro.com": { id: "demo-admin", name: "Amir Ben Salem", role: "ADMIN" },
  "trainer@gympro.com": { id: "demo-trainer", name: "Maya Carter", role: "TRAINER" },
  "client@gympro.com": { id: "demo-client", name: "Ahmed Mansour", role: "CLIENT" }
};

export const getDemoUser = (email: string, password: string): User | null => {
  if (!demoFallbackEnabled || password !== "Password123!") return null;
  const account = demoAccounts[email.toLowerCase()];
  return account ? { ...account, email: email.toLowerCase() } : null;
};

export const getDemoUserFromToken = (token: string): User | null => {
  if (!demoFallbackEnabled || !token.startsWith("demo:")) return null;
  const role = token.slice(5) as Role;
  const entry = Object.entries(demoAccounts).find(([, account]) => account.role === role);
  return entry ? { ...entry[1], email: entry[0] } : null;
};
