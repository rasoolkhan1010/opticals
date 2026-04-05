import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

// Simple client-side admin authentication
const ADMIN_KEY = "optical_care_admin";
const ADMIN_PASSWORD = "admin123"; // Simple password for demo
const MASTER_PASSWORD = "master123"; // Master password for admin panel

interface AdminSession {
  authenticated: boolean;
  role: "admin" | "master" | null;
}

function getAdminSession(): AdminSession {
  const stored = localStorage.getItem(ADMIN_KEY);
  if (!stored) return { authenticated: false, role: null };
  try {
    return JSON.parse(stored);
  } catch {
    return { authenticated: false, role: null };
  }
}

function setAdminSession(session: AdminSession) {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(session));
}

function clearAdminSession() {
  localStorage.removeItem(ADMIN_KEY);
}

export function useAdminCheck() {
  return useQuery({
    queryKey: ["admin-check"],
    queryFn: () => getAdminSession(),
    retry: false,
  });
}

export function useAdminLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      // Simple authentication check
      if (credentials.username === "master" && credentials.password === MASTER_PASSWORD) {
        const session = { authenticated: true, role: "master" as const };
        setAdminSession(session);
        return session;
      } else if (credentials.username === "admin" && credentials.password === ADMIN_PASSWORD) {
        const session = { authenticated: true, role: "admin" as const };
        setAdminSession(session);
        return session;
      } else {
        throw new Error("Invalid credentials");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-check"] });
    },
  });
}

export function useAdminLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      clearAdminSession();
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-check"] });
    },
  });
}
