export interface Vehicle {
  id: string;
  vehicle_number: string;
  driver_name: string;
  vehicle_type: "truck" | "car" | "van" | "motorcycle";
  phone: string;
  status: "active" | "inactive";
  created_at: string;
}

export interface CreateVehicleRequest {
  vehicle_number: string;
  driver_name: string;
  vehicle_type: "truck" | "car" | "van" | "motorcycle";
  phone: string;
}

export interface GetVehiclesResponse {
  vehicles: Vehicle[];
  time_ns: string;
}

export interface VehicleListResponse {
  vehicles: Vehicle[];
  time_ns: string;
}