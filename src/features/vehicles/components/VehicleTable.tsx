
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useVehicles } from "../hooks/useVehicles";
import VehicleLocationDetails from "./VehicleLocationDetails";

export default function VehicleTable() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useVehicles();

  if (isLoading) {
    return (
      <Box sx={{display: "flex", justifyContent: "center", padding: "16px"}}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Failed to fetch vehicles"}
      </Alert>
    );
  }

  const vehicles = data?.vehicles ?? [];

  if (vehicles.length === 0) {
    return (
      <Alert severity="info">
        No vehicles registered yet.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h6">
        Registered Vehicles ({vehicles.length})
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vehicle Number</TableCell>
              <TableCell>Driver Name</TableCell>
              <TableCell>Vehicle Type</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Location & Geofence</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {vehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell>
                  {vehicle.vehicle_number}
                </TableCell>

                <TableCell>
                  {vehicle.driver_name}
                </TableCell>

                <TableCell>
                  {vehicle.vehicle_type}
                </TableCell>

                <TableCell>
                  {vehicle.phone}
                </TableCell>
                <TableCell>
                  <VehicleLocationDetails vehicleId={vehicle.id} />
                </TableCell>
                <TableCell>
                  <Chip
                    label={vehicle.status}
                    color={
                      vehicle.status === "active"
                        ? "success"
                        : "default"
                    }
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
