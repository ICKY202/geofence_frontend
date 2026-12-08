
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Alert,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  Typography,
} from "@mui/material";

import { useGeofences } from "../../geofences/hooks/useGeofence";
import { useVehicles } from "../../vehicles/hooks/useVehicles";
import { useConfigureAlert } from "../hooks/useConfigureAlert";

import type { ConfigureAlertRequest } from "../types/alert.types";

const alertSchema = z.object({
  geofence_id: z.string().min(1, "Select a geofence"),
  vehicle_id: z.string(),
  event_type: z.enum(["entry", "exit", "both"]),
  enabled: z.boolean(),
});

type AlertFormValues = z.infer<typeof alertSchema>;

const AlertForm = () => {
  const { data: geofenceData } = useGeofences();
  const { data: vehicleData } = useVehicles();

  const configureAlertMutation = useConfigureAlert();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      geofence_id: "",
      vehicle_id: "",
      event_type: "both",
      enabled: true,
    },
  });

  const onSubmit = (values: AlertFormValues) => {
    const payload: ConfigureAlertRequest = {
      geofence_id: values.geofence_id,
      vehicle_id: values.vehicle_id || null,
      event_type: values.event_type,
      enabled: values.enabled,
    };

    configureAlertMutation.mutate(payload, {
      onSuccess: () => reset(),
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        maxWidth: 500,
        p: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <Typography variant="h6">
        Configure Geofence Alert
      </Typography>

      {configureAlertMutation.isError && (
        <Alert severity="error">
          {configureAlertMutation.error instanceof Error
            ? configureAlertMutation.error.message
            : "Unable to configure alert"}
        </Alert>
      )}

      <FormControl fullWidth error={!!errors.geofence_id}>
        <InputLabel>Geofence</InputLabel>

        <Controller
          name="geofence_id"
          control={control}
          render={({ field }) => (
            <Select {...field} label="Geofence">
              {(geofenceData?.geofences ?? [])
                .filter((geofence) => geofence.status === "active")
                .map((geofence) => (
                  <MenuItem key={geofence.id} value={geofence.id}>
                    {geofence.name}
                  </MenuItem>
                ))}
            </Select>
          )}
        />

        {errors.geofence_id && (
          <Typography color="error" variant="caption">
            {errors.geofence_id.message}
          </Typography>
        )}
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Vehicle</InputLabel>

        <Controller
          name="vehicle_id"
          control={control}
          render={({ field }) => (
            <Select {...field} label="Vehicle">
              <MenuItem value="">
                All vehicles
              </MenuItem>

              {(vehicleData?.vehicles ?? [])
                .filter((vehicle) => vehicle.status === "active")
                .map((vehicle) => (
                  <MenuItem key={vehicle.id} value={vehicle.id}>
                    {vehicle.vehicle_number}
                  </MenuItem>
                ))}
            </Select>
          )}
        />
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Event Type</InputLabel>

        <Controller
          name="event_type"
          control={control}
          render={({ field }) => (
            <Select {...field} label="Event Type">
              <MenuItem value="entry">Vehicle Entry</MenuItem>
              <MenuItem value="exit">Vehicle Exit</MenuItem>
              <MenuItem value="both">Entry and Exit</MenuItem>
            </Select>
          )}
        />
      </FormControl>

      <Controller
        name="enabled"
        control={control}
        render={({ field }) => (
            <FormControlLabel
            label="Enable alert"
            control={
                <Switch
                checked={field.value}
                onChange={(_, checked) => field.onChange(checked)}
                />
            }
            />
        )}
      />

      <Button
        type="submit"
        variant="contained"
        disabled={configureAlertMutation.isPending}
      >
        {configureAlertMutation.isPending
          ? "Saving..."
          : "Save Alert"}
      </Button>
    </Box>
  );
};

export default AlertForm;
