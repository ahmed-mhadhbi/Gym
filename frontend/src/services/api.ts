import { demoFallbackEnabled } from "./demo";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";
const REQUEST_TIMEOUT_MS = 20_000;

export interface ApiError extends Error {
  status?: number;
  details?: unknown;
}

const buildHeaders = (options: RequestInit) => {
  const headers = new Headers(options.headers);
  const token = localStorage.getItem("token");

  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return headers;
};

const handleUnauthorized = (path: string, status: number) => {
  if (status !== 401 || path === "/auth/login" || path === "/auth/register") return;
  if (demoFallbackEnabled && localStorage.getItem("token")?.startsWith("demo:")) return;
  localStorage.removeItem("token");
  window.dispatchEvent(new Event("gympro:unauthorized"));
};

export const apiRequest = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: buildHeaders(options),
      signal: options.signal ?? controller.signal
    });
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("GymPro's server is taking too long to respond. Please try again in a moment.");
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    handleUnauthorized(path, response.status);
    const error = new Error(data?.message ?? "Request failed") as ApiError;
    error.status = response.status;
    error.details = data?.details;
    throw error;
  }

  return data as T;
};

export const downloadApiFile = async (path: string, fallbackName: string) => {
  const response = await fetch(`${API_URL}${path}`, { headers: buildHeaders({}) });
  if (!response.ok) {
    handleUnauthorized(path, response.status);
    const data = await response.json().catch(() => null);
    throw new Error(data?.message ?? "Download failed");
  }

  const blob = await response.blob();
  const disposition = response.headers.get("content-disposition") ?? "";
  const match = disposition.match(/filename="?([^";]+)"?/i);
  const fileName = match?.[1] ?? fallbackName;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const getErrorMessage = (error: unknown, fallback = "Something went wrong") => {
  if (!(error instanceof Error)) return fallback;
  if (error.message === "Failed to fetch") return "Could not reach GymPro. Check your connection and try again.";
  return error.message;
};
