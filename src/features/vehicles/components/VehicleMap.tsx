
import { useEffect, useMemo } from "react";
import { useQueries } from "@tanstack/react-query";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

import {
  Alert,
  Box,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import type { Vehicle } from "../types/vehicle.types";
import { vehicleLocationQueryOptions } from "../hooks/vehicleLocationQueryOptions";
import { isLocationStale } from "../utils/locationUtils";

interface Props {
  vehicles: Vehicle[];
}

type Position = [number, number];

interface MapViewportProps {
  positions: Position[];
}

function MapViewport({ positions }: MapViewportProps) {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 1) {
      map.setView(positions[0], 14);
    } else if (positions.length > 1) {
      map.fitBounds(positions, {
        padding: [40, 40],
        maxZoom: 14,
      });
    }
  }, [map, positions]);

  return null;
}

export default function VehicleMap({ vehicles }: Props) {
  const locationQueries = useQueries({
    queries: vehicles.map((vehicle) =>
      vehicleLocationQueryOptions(vehicle.id)
    ),
  });

  const locations = useMemo(() => {
    return locationQueries
      .map((query, index) => ({
        vehicle: vehicles[index],
        data: query.data,
        isFetching: query.isFetching,
        isError: query.isError,
    }))
    .filter((item) => item.data?.current_location != null)
    }, [locationQueries, vehicles]);

  const positions: Position[] = useMemo(() => locations.map(({ data }) => [
    data!.current_location!.latitude,
    data!.current_location!.longitude,
  ]), [locations]);

  const isLoading =
    vehicles.length > 0 &&
    locationQueries.every((query) => query.isPending);

  const hasErrors = locationQueries.some(
    (query) => query.isError
  );

  if (vehicles.length === 0) {
    return (
      <Alert severity="info">
        Register a vehicle to view its location on the map.
      </Alert>
    );
  }

  if (isLoading) {
    return (
      <Box sx={{display: "flex", justifyContent: "center", padding: "16px"}}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack spacing={2}>
      {hasErrors && (
        <Alert severity="warning">
          Some vehicle locations could not be loaded.
        </Alert>
      )}

      <Typography variant="h6">
        Vehicle Map ({locations.length}/{vehicles.length} located)
      </Typography>

      <Box
        sx={{
          height: 500,
          width: "100%",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          zoomControl={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapViewport positions={positions} />

          {locations.map(({ vehicle, data }) => {
            const location = data!.current_location!;
            const geofences = data!.current_geofences;

            const stale = isLocationStale(
              location.timestamp
            );

            const markerColor = stale
              ? "#ed6c02"
              : geofences.length > 0
                ? "#2e7d32"
                : "#1976d2";

            return (
              <CircleMarker
                key={vehicle.id}
                center={[
                  location.latitude,
                  location.longitude,
                ]}
                radius={9}
                pathOptions={{
                  color: markerColor,
                  fillColor: markerColor,
                  fillOpacity: 0.8,
                }}
              >
                <Popup>
                  <Stack spacing={1}>
                    <strong>{vehicle.vehicle_number}</strong>

                    <Typography variant="body2">
                      Driver: {vehicle.driver_name}
                    </Typography>

                    <Typography variant="body2">
                      Latitude: {location.latitude}
                    </Typography>

                    <Typography variant="body2">
                      Longitude: {location.longitude}
                    </Typography>

                    <Typography variant="body2">
                      GPS time:{" "}
                      {new Date(location.timestamp).toLocaleString()}
                    </Typography>

                    <Typography variant="body2">
                      Location: {stale ? "Stale" : "Recent"}
                    </Typography>

                    <Typography variant="body2">
                      Geofences:{" "}
                      {geofences.length > 0
                        ? geofences
                            .map((item: { geofence_name: string }) => item.geofence_name)
                            .join(", ")
                        : "Outside all geofences"}
                    </Typography>
                  </Stack>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </Box>
    </Stack>
  );
}
