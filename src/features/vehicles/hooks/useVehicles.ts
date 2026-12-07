import { useQuery } from "@tanstack/react-query";
import { getVehicles } from "../api/vehicleApi";

export const useVehicles = () => {
  return useQuery({
    queryKey: ["vehicles"],
    queryFn: getVehicles,
  });
};