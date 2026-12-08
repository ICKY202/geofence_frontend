import { useState, useCallback } from "react";

import {
  Box,
  Divider,
  Typography,
  Paper,
} from "@mui/material";

import GeofenceTable from "../components/GeofenceTable";
import GeofenceMap from "../components/GeofenceMap";
import GeofenceDrawingMap from "../components/GeofenceDrawingMap";

import type { Coordinate } from "../types/geofence.types";
import GeofenceForm from "../components/GeoFenceForm";

export default function GeofenceManagementPage() {
  const [coordinates, setCoordinates] = useState<Coordinate[]>([]);

  const handleCoordinatesChange = useCallback(
    (newCoordinates: Coordinate[]) => {
      setCoordinates(newCoordinates);
    },
    []
  );

  return (
    <Box sx={{display: "flex", flexDirection: "column", padding: "32px", gap: "32px"}}>
      <Typography variant="h4">
        Geofence Management
      </Typography>

      <Typography variant="h5">
        Draw a New Geofence
      </Typography>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <GeofenceDrawingMap
          coordinates={coordinates}
          onCoordinatesChange={handleCoordinatesChange}
        />
      </Paper>

      <GeofenceForm
        coordinates={coordinates}
        onCoordinatesChange={handleCoordinatesChange}
      />

      <Divider />

      <Typography variant="h5">
        Existing Geofences
      </Typography>

      <GeofenceTable />

      <Divider />

      <Typography variant="h5">
        Existing Geofence Boundaries
      </Typography>

      <GeofenceMap />
    </Box>
  );
}