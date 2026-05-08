const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export interface ApiError extends Error {
  status?: number;
  details?: unknown;
}

export const apiRequest = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {})
    }
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message ?? "Request failed") as ApiError;
    error.status = response.status;
    error.details = data?.details;
    throw error;
  }

  return data as T;
};
