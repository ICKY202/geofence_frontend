export type GeofenceCategory =
  | "delivery_zone"
  | "restricted_zone"
  | "toll_zone"
  | "customer_area";

export type GeofenceStatus = "active" | "inactive";

// API coordinate format: [latitude, longitude]
export type Coordinate = [number, number];

export interface CreateGeofenceRequest {
  name: string;
  description?: string;
  category: GeofenceCategory;
  coordinates: Coordinate[];
}

export interface Geofence {
  id: string;
  name: string;
  description: string | null;
  category: GeofenceCategory;
  status: GeofenceStatus;
  coordinates: Coordinate[];
  created_at: string;
}

export interface GeofenceListResponse {
  geofences: Geofence[];
  time_ns: string;
}