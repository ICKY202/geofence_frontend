import { useEffect } from 'react'
import './App.css'
import { Box } from '@mui/material';
import VehicleManagementPage from '../features/vehicles/pages/VehicleManagementPage';
import GeofenceManagementPage from '../features/geofences/pages/GeofenceManagement';

function App() {

  useEffect(() => {
  }, []);

  return (
    <Box>
      <VehicleManagementPage />
      <GeofenceManagementPage />
    </Box>

  )
}

export default App
