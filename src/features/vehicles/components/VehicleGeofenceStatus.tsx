import { Chip, Stack, Typography } from "@mui/material";

import type { CurrentGeofence } from "../types/vehicleLocation.types";

interface Props {
  geofences: CurrentGeofence[];
}

export default function VehicleGeofenceStatus({
  geofences,
}: Props) {
  if (geofences.length === 0) {
    return (
      <Chip
        label="Outside all geofences"
        color="default"
        size="small"
      />
    );
  }

  return (
    <Stack spacing={1}>
      <Chip
        label={`Inside ${geofences.length} geofence(s)`}
        color="success"
        size="small"
      />

      {geofences.map((geofence) => (
        <Typography key={geofence.geofence_id} variant="body2">
          {geofence.geofence_name}
        </Typography>
      ))}
    </Stack>
  );
}