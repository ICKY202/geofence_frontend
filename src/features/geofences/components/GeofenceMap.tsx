import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  Popup,
  useMap,
} from "react-leaflet";
import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useGeofences } from "../hooks/useGeofence";
import type {
  Coordinate,
  Geofence,
  GeofenceCategory,
} from "../types/geofence.types";

type CategoryStyle = {
  color: string;
  fillColor: string;
};

const categoryStyles: Record<GeofenceCategory, CategoryStyle> = {
  delivery_zone: {
    color: "#1976d2",
    fillColor: "#42a5f5",
  },
  restricted_zone: {
    color: "#d32f2f",
    fillColor: "#ef5350",
  },
  toll_zone: {
    color: "#ed6c02",
    fillColor: "#ff9800",
  },
  customer_area: {
    color: "#2e7d32",
    fillColor: "#66bb6a",
  },
};

const categoryLabels: Record<GeofenceCategory, string> = {
  delivery_zone: "Delivery Zone",
  restricted_zone: "Restricted Zone",
  toll_zone: "Toll Zone",
  customer_area: "Customer Area",
};

function MapViewport({
  positions,
}: {
  positions: Coordinate[][];
}) {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 0) return;

    const allCoordinates = positions.flat();

    if (allCoordinates.length === 0) return;

    if (allCoordinates.length === 1) {
      map.setView(allCoordinates[0], 14);
      return;
    }

    map.fitBounds(allCoordinates, {
      padding: [40, 40],
      maxZoom: 15,
    });
  }, [map, positions]);

  return null;
}

export default function GeofenceMap() {
  const { data, isPending, isError } = useGeofences();

  
  const geofences = useMemo(() => data?.geofences ?? [], [data]);
  const positions = useMemo(
      () => geofences
          .filter(
            (geofence) =>
              geofence.status === "active" &&
              geofence.coordinates.length >= 4
          )
          .map((geofence) => geofence.coordinates),
    [geofences]
  );

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        Unable to load geofence map.
      </Alert>
    );
  }

  if (geofences.length === 0) {
    return (
      <Alert severity="info">
        No geofences available to display.
      </Alert>
    );
  }

  return (
    <Box>
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={13}
        zoomControl={true}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "8px",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapViewport positions={positions} />

        {geofences.map((geofence: Geofence) => {
          if (geofence.coordinates.length < 4) return null;

          const style = categoryStyles[geofence.category];

          return (
            <Polygon
              key={geofence.id}
              positions={geofence.coordinates}
              pathOptions={{
                color: style.color,
                fillColor: style.fillColor,
                fillOpacity:
                  geofence.status === "active" ? 0.3 : 0.08,
                opacity:
                  geofence.status === "active" ? 1 : 0.4,
                dashArray:
                  geofence.status === "active" ? undefined : "6 6",
              }}
            >
              <Popup>
                <Typography sx={{fontWeight: "600"}}>
                  {geofence.name}
                </Typography>

                <Typography variant="body2">
                  {categoryLabels[geofence.category]}
                </Typography>

                <Typography variant="body2">
                  Status: {geofence.status}
                </Typography>

                <Typography variant="body2">
                  {geofence.description || "No description"}
                </Typography>
              </Popup>
            </Polygon>
          );
        })}
      </MapContainer>
    </Box>
  );
}