
export type ViolationEventType = "enter" | "exit";

export interface Violation {
  id: string;
  vehicle_id: string;
  vehicle_number: string;
  geofence_id: string;
  geofence_name: string;
  event_type: ViolationEventType;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface ViolationFilters {
  vehicle_id?: string;
  geofence_id?: string;
  start_date?: string;
  end_date?: string;
  limit?: number;
}

export interface ViolationHistoryResponse {
  violations: Violation[];
  total_count: number;
  time_ns: string;
}
