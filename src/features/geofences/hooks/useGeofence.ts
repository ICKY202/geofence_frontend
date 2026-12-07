import { useQuery } from "@tanstack/react-query";
import { getGeofences } from "../api/geofenceApi";
import { queryKeys } from "../../../services/queryKeys";

export const useGeofences = () => {
  return useQuery({
    queryKey: queryKeys.geofences.lists(),
    queryFn: getGeofences,
  });
};