import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SiteSettings } from "@shared/schema";

// Use relative API path - Vite will proxy to localhost:3001 in development
const API_URL = "/api";

export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      try {
        const response = await fetch(`${API_URL}/settings`);
        if (!response.ok) {
          throw new Error("Failed to fetch settings");
        }
        return response.json();
      } catch (error) {
        console.error("Error fetching settings:", error);
        throw error;
      }
    },
    retry: 1,
  });
}

export function useUpdateSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updates: Partial<Omit<SiteSettings, "id">>) => {
      try {
        const response = await fetch(`${API_URL}/settings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updates),
        });
        if (!response.ok) {
          throw new Error("Failed to update settings");
        }
        return response.json();
      } catch (error) {
        console.error("Error updating settings:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
  });
}
