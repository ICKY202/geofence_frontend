import { Box, Divider, Typography } from "@mui/material";

import AlertForm from "../components/AlertForm";
import AlertTable from "../components/AlertTable";

const AlertManagementPage = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Typography variant="h5" sx={{fontWeight:"600"}}>
        Alert Management
      </Typography>

      <AlertForm />

      <Divider />

      <Typography variant="h6">
        Configured Alerts
      </Typography>

      <AlertTable />
    </Box>
  );
};

export default AlertManagementPage;