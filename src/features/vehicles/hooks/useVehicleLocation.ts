import { useQuery } from "@tanstack/react-query";
import { getVehicleLocation } from "../api/vehicleApi";
import { queryKeys } from "../../../services/queryKeys";

export const useVehicleLocation = (vehicleId: string) => {
  return useQuery({
    queryKey: queryKeys.vehicles.location(vehicleId),

    queryFn: () => getVehicleLocation(vehicleId),
    
    enabled: Boolean(vehicleId),
    retry:1,
    refetchIntervalInBackground: true,
    staleTime: 10000, // 10 seconds
    // refetchInterval: 5000,
  });
};