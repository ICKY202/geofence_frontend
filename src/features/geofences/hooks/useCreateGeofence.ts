import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createGeofence } from "../api/geofenceApi";
import { queryKeys } from "../../../services/queryKeys";

export const useCreateGeofence = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGeofence,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.geofences.lists(),
      });
    },
  });
};