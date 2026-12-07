import { useQuery } from "@tanstack/react-query";
import { getVehicleLocation } from "../api/vehicleApi";

export const useVehicleLocation = (vehicleId: string) => {
  return useQuery({
    queryKey: ["vehicle-location", vehicleId],

    queryFn: () => getVehicleLocation(vehicleId),

    enabled: Boolean(vehicleId),

    refetchInterval: 5000,
  });
};