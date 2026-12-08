import { useMutation, useQueryClient } from "@tanstack/react-query";

import { configureAlert } from "../api/alertsApi";
import { queryKeys } from "../../../services/queryKeys";

import type {
  ConfigureAlertRequest,
} from "../types/alert.types";

export const useConfigureAlert = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ConfigureAlertRequest) =>
      configureAlert(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.alerts.lists(),
      });
    },
  });
};