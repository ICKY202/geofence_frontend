import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createVehicle } from "../api/vehicleApi";

export const useCreateVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicle,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });
};