
import {
  Alert,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  Box,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useViolations } from "../hooks/useViolations";
import type { ViolationFilters } from "../types/violation.types";

interface ViolationTableProps {
  filters: ViolationFilters;
}

const ViolationTable = ({ filters }: ViolationTableProps) => {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useViolations(filters);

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
          : "Failed to load violation history"}
      </Alert>
    );
  }

  const violations = data?.violations ?? [];

  if (violations.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          No violation events found for the selected filters.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Total events: {data?.total_count ?? 0}
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vehicle</TableCell>
              <TableCell>Geofence</TableCell>
              <TableCell>Event</TableCell>
              <TableCell>Latitude</TableCell>
              <TableCell>Longitude</TableCell>
              <TableCell>Timestamp</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {violations.map((violation) => (
              <TableRow key={violation.id} hover>
                <TableCell>{violation.vehicle_number}</TableCell>

                <TableCell>{violation.geofence_name}</TableCell>

                <TableCell>
                  <Chip
                    label={violation.event_type.toUpperCase()}
                    color={
                      violation.event_type === "enter"
                        ? "success"
                        : "warning"
                    }
                    size="small"
                  />
                </TableCell>

                <TableCell>{violation.latitude.toFixed(6)}</TableCell>

                <TableCell>{violation.longitude.toFixed(6)}</TableCell>

                <TableCell>
                  {new Date(violation.timestamp).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ViolationTable;
