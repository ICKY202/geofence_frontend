export interface VehicleCurrentLocation {
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface CurrentGeofence {
  geofence_id: string;
  geofence_name: string;
  category?: string;
}

export interface VehicleLocationResponse {
  vehicle_id: string;
  vehicle_number: string;
  current_location: VehicleCurrentLocation | null;
  current_geofences: CurrentGeofence[];
}