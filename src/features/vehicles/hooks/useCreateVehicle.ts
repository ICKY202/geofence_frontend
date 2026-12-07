import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createVehicle } from "../api/vehicleApi";
import { queryKeys } from "../../../services/queryKeys";

export const useCreateVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicle,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.vehicles.lists(),
      });
    },
  });
};