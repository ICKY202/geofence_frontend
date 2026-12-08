import { useEffect } from "react";

import {
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  geofenceSchema,
  type GeofenceFormValues,
} from "../schemas/geofenceSchema";

import { useCreateGeofence } from "../hooks/useCreateGeofence";

import type { Coordinate } from "../types/geofence.types";

interface GeofenceFormProps {
  coordinates: Coordinate[];
  onCoordinatesChange: (coordinates: Coordinate[]) => void;
}

const defaultValues: GeofenceFormValues = {
  name: "",
  description: "",
  category: "delivery_zone",
  coordinates: [],
};

export default function GeofenceForm({
  coordinates,
  onCoordinatesChange,
}: GeofenceFormProps) {
  const createGeofenceMutation = useCreateGeofence();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
	clearErrors
  } = useForm<GeofenceFormValues>({
    resolver: zodResolver(geofenceSchema),
    defaultValues,
  });
  console.log(errors);
  useEffect(() => {
    setValue("coordinates", coordinates, {
      shouldValidate: false,
      shouldDirty: coordinates.length > 0,
    });
  }, [coordinates, setValue]);

  const onSubmit = (data: GeofenceFormValues) => {
    createGeofenceMutation.mutate(data, {
      onSuccess: () => {
        reset(defaultValues);
		clearErrors("coordinates");
        onCoordinatesChange([]);
      },
    });
  };

  return (
    <form
	  style={{display: "flex", flexDirection: "column", gap: "18px", maxWidth: "600px"}}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Typography variant="h6">
        Geofence Details
      </Typography>

      <TextField
        label="Geofence Name"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
        fullWidth
      />

      <TextField
        label="Description"
        {...register("description")}
        error={!!errors.description}
        helperText={errors.description?.message}
        multiline
        rows={2}
        fullWidth
      />

      <TextField
        select
        label="Category"
        defaultValue="delivery_zone"
        {...register("category")}
        error={!!errors.category}
        helperText={errors.category?.message}
        fullWidth
      >
        <MenuItem value="delivery_zone">Delivery Zone</MenuItem>
        <MenuItem value="restricted_zone">Restricted Zone</MenuItem>
        <MenuItem value="toll_zone">Toll Zone</MenuItem>
        <MenuItem value="customer_area">Customer Area</MenuItem>
      </TextField>

      <Typography variant="body2">
        Selected polygon:{" "}
        {coordinates.length >= 4
          ? `${coordinates.length - 1} vertices`
          : "No polygon selected"}
      </Typography>

      {errors.coordinates && (
        <Typography color="error" variant="caption">
          {errors.coordinates.message}
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        disabled={createGeofenceMutation.isPending}
      >
        {createGeofenceMutation.isPending
          ? "Creating..."
          : "Create Geofence"}
      </Button>

      {createGeofenceMutation.isError && (
        <Typography color="error">
          Unable to create geofence. Please try again.
        </Typography>
      )}
    </form>
  );
}