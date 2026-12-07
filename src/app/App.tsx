import { useEffect } from 'react'
import './App.css'
import { Box } from '@mui/material';
import VehicleManagementPage from '../features/vehicles/pages/VehicleManagementPage';

function App() {

  useEffect(() => {
  }, []);

  return (
    <Box>
      <VehicleManagementPage />
    </Box>

  )
}

export default App
