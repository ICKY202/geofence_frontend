import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  
} from "@mui/material";

import {
  Dashboard,
  DirectionsCar,
  Fence,
  Notifications,
  History,
} from "@mui/icons-material";

import { NavLink } from "react-router-dom";
import { ROUTE_PATHS } from "../../app/routePaths";

const navigationItems = [
  {
    label: "Dashboard",
    path: ROUTE_PATHS.DASHBOARD,
    icon: <Dashboard />,
  },
  {
    label: "Vehicles",
    path: ROUTE_PATHS.VEHICLES,
    icon: <DirectionsCar />,
  },
  {
    label: "Geofences",
    path: ROUTE_PATHS.GEOFENCES,
    icon: <Fence />,
  },
  {
    label: "Alerts",
    path: ROUTE_PATHS.ALERTS,
    icon: <Notifications />,
  },
  {
    label: "Violations",
    path: ROUTE_PATHS.VIOLATIONS,
    icon: <History />,
  },
];

const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 250,
        flexShrink: 0,
        borderRight: 1,
        borderColor: "divider",
        p: 2,
      }}
    >
      <Typography variant="h6" sx={{ p: 2, fontWidth: "700px"}}>
        Fleet Monitor
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <List>
        {navigationItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            end={item.path === ROUTE_PATHS.DASHBOARD}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              "&.active": {
                backgroundColor: "action.selected",
                color: "primary.main",
                "& .MuiListItemIcon-root": {
                  color: "primary.main",
                },
              },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;