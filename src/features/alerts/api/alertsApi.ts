import axiosClient from "../../../services/api/axiosClient";

import type {
  AlertListResponse,
  ConfigureAlertRequest,
} from "../types/alert.types";

export const getAlerts = async (): Promise<AlertListResponse> => {
  const response =
    await axiosClient.get<AlertListResponse>("/alerts");

  return response.data;
};

export const configureAlert = async (
  payload: ConfigureAlertRequest
): Promise<void> => {
  await axiosClient.post("/alerts/configure", payload);
};