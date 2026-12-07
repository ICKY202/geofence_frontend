import { Box, Divider, Typography } from "@mui/material";

import VehicleForm from "../components/VehicleForm";
import VehicleTable from "../components/VehicleTable";

export default function VehicleManagementPage() {
  return (
    <Box sx={{display: "flex", flexDirection: "column", gap: "16px", padding: "16px"}}>
      <Typography variant="h4">
        Vehicle Management
      </Typography>

      <VehicleForm />

      <Divider />

      <VehicleTable />

    </Box>
  );
}
