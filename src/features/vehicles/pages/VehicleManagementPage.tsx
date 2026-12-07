import {
  Box,
  Divider,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";

import VehicleForm from "../components/VehicleForm";
import VehicleTable from "../components/VehicleTable";
import VehicleMap from "../components/VehicleMap";
import { useVehicles } from "../hooks/useVehicles";

export default function VehicleManagementPage() {
  const {
    data,
    isPending,
    isError,
  } = useVehicles();

  const vehicles = data?.vehicles ?? [];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, padding: 2 }}>
      <Typography variant="h4">
        Vehicle Management
      </Typography>

      <VehicleForm />

      <Divider />

      <VehicleTable />

      <Divider />

      <Typography variant="h5">
        Fleet Location
      </Typography>

      {isPending ? (
        <CircularProgress />
      ) : isError ? (
        <Alert severity="error">
          Unable to load vehicles for the map.
        </Alert>
      ) : (
        <VehicleMap vehicles={vehicles} />
      )}
    </Box>
  );
}