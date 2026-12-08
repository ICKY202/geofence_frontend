import { useEffect } from 'react'
import './App.css'
import { Box } from '@mui/material';
import VehicleManagementPage from '../features/vehicles/pages/VehicleManagementPage';
import GeofenceManagementPage from '../features/geofences/pages/GeofenceManagement';
import AlertManagementPage from '../features/alerts/pages/AlertManagement';
import ViolationHistoryPage from '../features/violations/pages/ViolationsHistoryPage';

function App() {

  useEffect(() => {
  }, []);

  return (
    <Box>
      <VehicleManagementPage />
      <GeofenceManagementPage />
      <AlertManagementPage />
      <ViolationHistoryPage />
    </Box>

  )
}

export default App
