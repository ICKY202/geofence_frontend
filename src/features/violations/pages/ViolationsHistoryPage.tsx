
import { useState } from "react";
import { Box, Typography } from "@mui/material";

import ViolationTable from "../components/ViolationsTable";
import type { ViolationFilters } from "../types/violation.types";
import ViolationFiltersComponent from "../components/ViolationFilter";

const ViolationHistoryPage = () => {
  const [filters, setFilters] = useState<ViolationFilters>({
    limit: 50,
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Typography variant="h5" sx={{fontWeight: "600"}}>
        Violation History
      </Typography>

      <ViolationFiltersComponent onApply={setFilters}/>

      <ViolationTable filters={filters} />
    </Box>
  );
};

export default ViolationHistoryPage;
