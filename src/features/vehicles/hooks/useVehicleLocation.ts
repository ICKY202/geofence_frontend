import { useQuery } from "@tanstack/react-query";
import { vehicleLocationQueryOptions } from "./vehicleLocationQueryOptions";

export const useVehicleLocation = (vehicleId: string) => {
  return useQuery(vehicleLocationQueryOptions(vehicleId));
};