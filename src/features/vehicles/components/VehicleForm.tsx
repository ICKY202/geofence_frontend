
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import {
  vehicleSchema,
  type VehicleFormValues,
} from "../schemas/vehicleSchema";

import { useCreateVehicle } from "../hooks/useCreateVehicle";

export default function VehicleForm() {
  const createVehicleMutation = useCreateVehicle();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      vehicle_number: "",
      driver_name: "",
      vehicle_type: "truck",
      phone: "",
    },
  });

  const onSubmit = (data: VehicleFormValues) => {
    createVehicleMutation.mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{display: "flex", flexDirection: "column", gap: "16px", maxWidth: "500px"}}
    >
      <Typography variant="h5">
        Register Vehicle
      </Typography>

      <TextField
        label="Vehicle Number"
        {...register("vehicle_number")}
        error={!!errors.vehicle_number}
        helperText={errors.vehicle_number?.message}
        fullWidth
        required
      />

      <TextField
        label="Driver Name"
        {...register("driver_name")}
        error={!!errors.driver_name}
        helperText={errors.driver_name?.message}
        fullWidth
        required
      />

      <TextField
        select
        label="Vehicle Type"
        defaultValue="truck"
        {...register("vehicle_type")}
        error={!!errors.vehicle_type}
        helperText={errors.vehicle_type?.message}
        fullWidth
      >
        <MenuItem value="truck">Truck</MenuItem>
        <MenuItem value="car">Car</MenuItem>
        <MenuItem value="van">Van</MenuItem>
        <MenuItem value="motorcycle">Motorcycle</MenuItem>
      </TextField>

      <TextField
        label="Phone Number"
        {...register("phone")}
        error={!!errors.phone}
        helperText={errors.phone?.message}
        fullWidth
        required
      />

      {createVehicleMutation.isError && (
        <Typography color="error">
          Failed to register vehicle. Please try again.
        </Typography>
      )}

      {createVehicleMutation.isSuccess && (
        <Typography color="success.main">
          Vehicle registered successfully.
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        disabled={createVehicleMutation.isPending}
      >
        {createVehicleMutation.isPending
          ? "Registering..."
          : "Register Vehicle"}
      </Button>
    </form>
  );
}
