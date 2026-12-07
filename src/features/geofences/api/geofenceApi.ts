import axiosClient from "../../../services/api/axiosClient";
import type {
  CreateGeofenceRequest,
  GeofenceListResponse,
} from "../types/geofence.types";

export const getGeofences = async (): Promise<GeofenceListResponse> => {
  const response = await axiosClient.get<GeofenceListResponse>(
    "/geofences"
  );

  return response.data;
};

export const createGeofence = async (
  payload: CreateGeofenceRequest
): Promise<void> => {
  await axiosClient.post("/geofences", payload);
};