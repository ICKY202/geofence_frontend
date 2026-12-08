
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

import type { ViolationFilters } from "../types/violation.types";

import { useVehicles } from "../../vehicles/hooks/useVehicles";
import { useGeofences } from "../../geofences/hooks/useGeofence";
import { useState } from "react";

interface ViolationFiltersProps {
  onApply: (filters: ViolationFilters) => void;
}

const ViolationFiltersComponent = ({
  onApply,
}: ViolationFiltersProps) => {
  const { data: vehicleData } = useVehicles();
  const { data: geofenceData } = useGeofences();

  const [vehicleId, setVehicleId] = useState("");
  const [geofenceId, setGeofenceId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleApply = () => {
    onApply({
      vehicle_id: vehicleId || undefined,
      geofence_id: geofenceId || undefined,
      start_date: new Date(startDate).toISOString() || undefined,
      end_date: new Date(startDate).toISOString() || undefined,
      limit: 50,
    });
  };

  const handleReset = () => {
    setVehicleId("");
    setGeofenceId("");
    setStartDate("");
    setEndDate("");
    onApply({ limit: 50 });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        alignItems: "center",
      }}
    >
      <FormControl sx={{ minWidth: 180 }}>
        <InputLabel>Vehicle</InputLabel>
        <Select
          value={vehicleId}
          label="Vehicle"
          onChange={(event) => setVehicleId(event.target.value)}
        >
          <MenuItem value="">All vehicles</MenuItem>
          {(vehicleData?.vehicles ?? []).map((vehicle) => (
            <MenuItem key={vehicle.id} value={vehicle.id}>
              {vehicle.vehicle_number}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 180 }}>
        <InputLabel>Geofence</InputLabel>
        <Select
          value={geofenceId}
          label="Geofence"
          onChange={(event) => setGeofenceId(event.target.value)}
        >
          <MenuItem value="">All geofences</MenuItem>
          {(geofenceData?.geofences ?? []).map((geofence) => (
            <MenuItem key={geofence.id} value={geofence.id}>
              {geofence.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        label="Start date"
        type="date"
        value={startDate}
        onChange={(event) => setStartDate(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <TextField
        label="End date"
        type="date"
        value={endDate}
        onChange={(event) => setEndDate(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <Button variant="contained" onClick={handleApply}>
        Apply
      </Button>

      <Button variant="outlined" onClick={handleReset}>
        Reset
      </Button>
    </Box>
  );
};

export default ViolationFiltersComponent;
