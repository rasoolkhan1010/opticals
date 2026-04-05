import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { InsertMessage } from "@shared/schema";
import { storage } from "@/lib/client-storage";

export function useMessages() {
  return useQuery({
    queryKey: ["messages"],
    queryFn: () => storage.getMessages(),
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertMessage) => {
      return storage.createMessage(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}
