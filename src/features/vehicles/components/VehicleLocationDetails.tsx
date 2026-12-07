import {
  Alert,
  Box,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import { useVehicleLocation } from "../hooks/useVehicleLocation";
import VehicleGeofenceStatus from "./VehicleGeofenceStatus";
import { isLocationStale } from "../utils/locationUtils";
import { Chip } from "@mui/material";

interface Props {
  vehicleId: string;
}

export default function VehicleLocationDetails({
  vehicleId,
}: Props) {
  const {
    data,
    isPending,
    isError,
    isFetching,
    error,
    dataUpdatedAt
    } = useVehicleLocation(vehicleId);

  if (isPending) {
    return <CircularProgress size={20} />;
  }
  
  if (isError) {
      return (
          <Alert severity="error">
        {error instanceof Error
          ? "Location not available. Waiting for GPS update."
          : "Unable to fetch location"}
      </Alert>
    );
  }

  if (!data.current_location) {
      return (
          <Alert severity="info">
        Location not available. Waiting for GPS update.
      </Alert>
    );
}

    const { latitude, longitude, timestamp } = data.current_location;
    const stale = isLocationStale(timestamp);

  return (
    <Stack spacing={2}>
        <Stack direction="row" spacing={1} >
            <Typography variant="caption" color="text.secondary">
                {isFetching ? "Updating location..." : "Location updated"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                Last synced: {new Date(dataUpdatedAt).toLocaleTimeString()}
            </Typography>
            <Chip
                label={stale ? "Location stale" : "Live location"}
                color={stale ? "warning" : "success"}
                size="small"
            ></Chip>

            {isFetching && <CircularProgress size={12} />}
        </Stack>
      <Box>
        <Typography variant="subtitle2">
          Current Location
        </Typography>

        <Typography variant="body2">
          Latitude: {latitude.toFixed(6)}
        </Typography>

        <Typography variant="body2">
          Longitude: {longitude.toFixed(6)}
        </Typography>
      </Box>

      <Box>
        <Typography variant="subtitle2">
          Last Updated
        </Typography>

        <Typography variant="body2">
          {new Date(timestamp).toLocaleString()}
        </Typography>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{marginBottom: "4px"}}>
          Geofence Status
        </Typography>

        <VehicleGeofenceStatus
          geofences={data.current_geofences}
        />
      </Box>
    </Stack>
  );
}