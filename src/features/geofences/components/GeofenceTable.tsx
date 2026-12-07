import {
  Alert,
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

import { useGeofences } from "../hooks/useGeofence";

const categoryLabels: Record<string, string> = {
  delivery_zone: "Delivery Zone",
  restricted_zone: "Restricted Zone",
  toll_zone: "Toll Zone",
  customer_area: "Customer Area",
};

export default function GeofenceTable() {
  const { data, isPending, isError, error } = useGeofences();

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        Unable to load geofences: {error.message}
      </Alert>
    );
  }

  const geofences = data?.geofences ?? [];

  if (geofences.length === 0) {
    return (
      <Alert severity="info">
        No geofences found. Create your first geofence.
      </Alert>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Geofence Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Coordinates</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {geofences.map((geofence) => (
            <TableRow key={geofence.id}>
              <TableCell>
                <Typography sx={{fontWeight: "600"}}>
                  {geofence.name}
                </Typography>
              </TableCell>

              <TableCell>
                {geofence.description || "-"}
              </TableCell>

              <TableCell>
                {categoryLabels[geofence.category] ?? geofence.category}
              </TableCell>

              <TableCell>
                <Chip
                  label={geofence.status}
                  color={
                    geofence.status === "active"
                      ? "success"
                      : "default"
                  }
                  size="small"
                />
              </TableCell>

              <TableCell>
                {geofence.coordinates.length - 1} vertices
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}