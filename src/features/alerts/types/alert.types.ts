export type AlertEventType = "entry" | "exit" | "both";

export type AlertStatus = "active" | "inactive";

export interface ConfigureAlertRequest {
  geofence_id: string;
  vehicle_id?: string | null;
  event_type: AlertEventType;
  enabled: boolean;
}

export interface AlertConfiguration {
  id: number;
  geofence_id: string;
  geofence_name: string;
  vehicle_id: string | null;
  vehicle_number: string | null;
  event_type: AlertEventType;
  status: AlertStatus;
  created_at: string;
}

export interface AlertListResponse {
  alerts: AlertConfiguration[];
  time_ns: string;
}