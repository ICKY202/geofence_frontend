import { Box, Typography, Divider } from "@mui/material";
import GeofenceForm from "../components/GeoFenceForm";
import GeofenceTable from "../components/GeofenceTable";

export default function GeofenceManagementPage() {
  return (
    <Box sx={{display: "flex", flexDirection: "column", gap:"32px", padding: "32px"}}>
      <Typography variant="h4">
        Geofence Management
      </Typography>

      <GeofenceForm />
      <GeofenceTable />

      <Divider />
    </Box>
  );
}