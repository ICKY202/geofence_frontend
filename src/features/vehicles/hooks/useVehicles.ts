import { useQuery } from "@tanstack/react-query";
import { getVehicles } from "../api/vehicleApi";
import { queryKeys } from "../../../services/queryKeys";

export const useVehicles = () => {
  return useQuery({
    queryKey: queryKeys.vehicles.lists(),
    queryFn: getVehicles,
  });
};