
import { Box, Typography, Button } from "@mui/material";

import {
  DirectionsCar,
  Map,
  NotificationsActive,
  History,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import DashboardStatCard from "../components/DashboardStateCard";
import RecentActivityTable from "../components/RecentActivityTable";

import { useVehicles } from "../../vehicles/hooks/useVehicles";
import { useGeofences } from "../../geofences/hooks/useGeofence";
import { useAlerts } from "../../alerts/hooks/useAlerts";
import { useViolations } from "../../violations/hooks/useViolations";

import { ROUTE_PATHS } from "../../../app/routePaths";

// Returns today's date in local YYYY-MM-DD format.
const getTodayDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return new Date(`${year}-${month}-${day}`).toISOString();
};

const DashboardPage = () => {
  const navigate = useNavigate();

  const { data: vehicleData, isLoading: vehiclesLoading } = useVehicles();

  const { data: geofenceData, isLoading: geofencesLoading } =
    useGeofences();

  const { data: alertData, isLoading: alertsLoading } = useAlerts();

  const {
    data: violationData,
    isLoading: violationsLoading,
    isError: violationsError,
  } = useViolations({
    start_date: getTodayDate(),
    end_date: getTodayDate(),
    limit: 5,
  });

  const vehicles = vehicleData?.vehicles ?? [];
  const geofences = geofenceData?.geofences ?? [];
  const alerts = alertData?.alerts ?? [];

  const activeVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "active"
  ).length;

  const activeGeofences = geofences.filter(
    (geofence) => geofence.status === "active"
  ).length;

  const enabledAlerts = alerts.filter(
    (alert) => alert.status === "active"
  ).length;

  const activities = violationData?.violations ?? [];

  return (
    <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
      {/* Page heading */}
      <Box>
        <Typography variant="h5" sx={{fontWeight: 600}}>
          Dashboard
        </Typography>

        <Typography color="text.secondary" variant="body2">
          Overview of your fleet and geofence activity.
        </Typography>
      </Box>

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        <DashboardStatCard
          title="Total Vehicles"
          value={vehicles.length}
          subtitle={`${activeVehicles} active vehicles`}
          icon={<DirectionsCar color="primary" />}
          loading={vehiclesLoading}
        />

        <DashboardStatCard
          title="Active Geofences"
          value={activeGeofences}
          subtitle={`${geofences.length} total geofences`}
          icon={<Map color="primary" />}
          loading={geofencesLoading}
        />

        <DashboardStatCard
          title="Enabled Alerts"
          value={enabledAlerts}
          subtitle={`${alerts.length} total configurations`}
          icon={<NotificationsActive color="primary" />}
          loading={alertsLoading}
        />

        <DashboardStatCard
          title="Today's Events"
          value={violationData?.total_count ?? 0}
          subtitle="Vehicle entry and exit events"
          icon={<History color="primary" />}
          loading={violationsLoading}
        />
      </Box>

      {/* Quick navigation */}
      <Box>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Quick Navigation
        </Typography>

        <Box sx={{display: "flex", flexWrap: "wrap", gap: 2}}>
          <Button
            variant="outlined"
            startIcon={<DirectionsCar />}
            onClick={() => navigate(ROUTE_PATHS.VEHICLES)}
          >
            Vehicles
          </Button>

          <Button
            variant="outlined"
            startIcon={<Map />}
            onClick={() => navigate(ROUTE_PATHS.GEOFENCES)}
          >
            Geofences
          </Button>

          <Button
            variant="outlined"
            startIcon={<NotificationsActive />}
            onClick={() => navigate(ROUTE_PATHS.ALERTS)}
          >
            Alerts
          </Button>

          <Button
            variant="outlined"
            startIcon={<History />}
            onClick={() => navigate(ROUTE_PATHS.VIOLATIONS)}
          >
            Violations
          </Button>
        </Box>
      </Box>

      {/* Recent activity */}
      <Box>
        <Box
          sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2}}
        >
          <Typography variant="h6" sx={{fontWeight: 700}}>
            Today's Vehicle Activity
          </Typography>

          <Button
            size="small"
            onClick={() => navigate(ROUTE_PATHS.VIOLATIONS)}
          >
            View All
          </Button>
        </Box>

        <RecentActivityTable
          activities={activities}
          loading={violationsLoading}
          error={violationsError}
        />
      </Box>
    </Box>
  );
};

export default DashboardPage;
