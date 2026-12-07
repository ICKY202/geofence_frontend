import axiosClient from "../../../services/api/axiosClient";
import type { CreateVehicleRequest, GetVehiclesResponse } from "../types/vehicle.types";

export const getVehicles = async (): Promise<GetVehiclesResponse> => {
  const response = await axiosClient.get<GetVehiclesResponse>("/vehicles");
  return response.data;
};

export const createVehicle = async (
  payload: CreateVehicleRequest
) => {
  const response = await axiosClient.post("/vehicles", payload);

  return response.data;
};

export const getVehicleLocation = async (vehicleId: string) => {
    const response = await axiosClient.get(`/vehicles/location/${vehicleId}`);
    return response.data;
}