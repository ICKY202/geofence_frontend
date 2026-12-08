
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

import { useAlerts } from "../hooks/useAlerts";

const eventLabels: Record<string, string> = {
  entry: "Vehicle Entry",
  exit: "Vehicle Exit",
  both: "Entry & Exit",
};

const AlertTable = () => {
  const { data, isLoading, isError, error } = useAlerts();

  if (isLoading) {
    return (
      <Paper sx={{ p: 3, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Paper>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Failed to load alert configurations"}
      </Alert>
    );
  }

  const alerts = data?.alerts ?? [];

  if (alerts.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          No alert configurations found.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Geofence</TableCell>
            <TableCell>Vehicle</TableCell>
            <TableCell>Event</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created At</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {alerts.map((alert:any) => (
            <TableRow key={alert?.alert_id}>
              <TableCell>{alert.geofence_name}</TableCell>

              <TableCell>
                {alert.vehicle_number ?? "All vehicles"}
              </TableCell>

              <TableCell>
                {eventLabels[alert.event_type] ?? alert.event_type}
              </TableCell>

              <TableCell>
                <Chip
                  label={alert.status}
                  color={
                    alert.status === "active" ? "success" : "default"
                  }
                  size="small"
                />
              </TableCell>

              <TableCell>
                {new Date(alert.created_at).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AlertTable;
