import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import VehicleManagementPage from "../features/vehicles/pages/VehicleManagementPage";
import GeofenceManagementPage from "../features/geofences/pages/GeofenceManagement";
import AlertManagementPage from "../features/alerts/pages/AlertManagement";
import ViolationHistoryPage from "../features/violations/pages/ViolationsHistoryPage";

import { ROUTE_PATHS } from "./routePaths";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: ROUTE_PATHS.VEHICLES.slice(1),
        element: <VehicleManagementPage />,
      },
      {
        path: ROUTE_PATHS.GEOFENCES.slice(1),
        element: <GeofenceManagementPage />,
      },
      {
        path: ROUTE_PATHS.ALERTS.slice(1),
        element: <AlertManagementPage />,
      },
      {
        path: ROUTE_PATHS.VIOLATIONS.slice(1),
        element: <ViolationHistoryPage />,
      },
    ],
  },
]);