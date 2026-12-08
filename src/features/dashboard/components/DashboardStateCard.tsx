
import { Card, CardContent, Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface DashboardStatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: ReactNode;
  loading?: boolean;
}

const DashboardStatCard = ({
  title,
  value,
  subtitle,
  icon,
  loading = false,
}: DashboardStatCardProps) => {
  return (
    <Card>
      <CardContent>
        <Box sx={{display: 'flex', justifyContent: "space-between", alignItems: "center"}}>
          <Typography color="text.secondary" variant="body2">
            {title}
          </Typography>

          {icon}
        </Box>

        <Typography variant="h4" sx={{ mt: 2, fontWeight: "700"}}>
          {loading ? "..." : value}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default DashboardStatCard;
