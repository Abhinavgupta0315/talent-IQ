import { useQuery } from "@tanstack/react-query";
import { sessionApi } from "../api/sessions"; 
export const useActiveSessions = () => {
  return useQuery({
    queryKey: ["activeSessions"],
    queryFn: sessionApi.getActiveSessions,
    refetchInterval: 5000,
  });
};