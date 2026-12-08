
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

import type { Violation } from "../../violations/types/violation.types";

interface RecentActivityTableProps {
  activities: Violation[];
  loading: boolean;
  error: boolean;
}

const RecentActivityTable = ({
  activities,
  loading,
  error,
}: RecentActivityTableProps) => {
  if (loading) {
    return (
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <CircularProgress />
      </Paper>
    );
  }

  if (error) {
    return <Alert severity="error">Unable to load recent activity.</Alert>;
  }

  if (activities.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          No vehicle activity recorded today.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Vehicle</TableCell>
            <TableCell>Geofence</TableCell>
            <TableCell>Event</TableCell>
            <TableCell>Time</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {activities.map((activity) => (
            <TableRow key={activity.id} hover>
              <TableCell>{activity.vehicle_number}</TableCell>

              <TableCell>{activity.geofence_name}</TableCell>

              <TableCell>
                <Chip
                  label={activity.event_type.toUpperCase()}
                  size="small"
                  color={
                    activity.event_type === "enter"
                      ? "success"
                      : "warning"
                  }
                />
              </TableCell>

              <TableCell>
                {new Date(activity.timestamp).toLocaleTimeString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default RecentActivityTable;
