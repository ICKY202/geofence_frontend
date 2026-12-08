import { useQuery } from "@tanstack/react-query";
import { getAlerts } from "../api/alertsApi";
import { queryKeys } from "../../../services/queryKeys";

export const useAlerts = () => {
  return useQuery({
    queryKey: queryKeys.alerts.lists(),
    queryFn: getAlerts,
  });
};