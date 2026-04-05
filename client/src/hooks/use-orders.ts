import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { InsertOrder } from "@shared/schema";
import { storage } from "@/lib/client-storage";

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => storage.getOrders(),
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertOrder) => {
      return storage.createOrder(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
