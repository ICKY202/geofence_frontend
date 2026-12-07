import { queryKeys } from "../../../services/queryKeys";
import { getVehicleLocation } from "../api/vehicleApi";

export const vehicleLocationQueryOptions = (vehicleId: string) => ({
  queryKey: queryKeys.vehicles.location(vehicleId),

  queryFn: () => getVehicleLocation(vehicleId),

  enabled: Boolean(vehicleId),

  staleTime: 3000,

  refetchInterval: 10000,

  refetchIntervalInBackground: true,

  retry: 1,
});