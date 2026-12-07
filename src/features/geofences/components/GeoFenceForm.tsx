import { Button, MenuItem, TextField, Typography } from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
	geofenceSchema,
	type GeofenceFormValues,
} from "../schemas/geofenceSchema";

import { useCreateGeofence } from "../hooks/useCreateGeofence";
import { useState } from "react";

const defaultValues: GeofenceFormValues = {
	name: "",
	description: "",
	category: "delivery_zone",
	coordinates: [
		[12.9716, 77.5946],
		[12.9726, 77.5956],
		[12.9736, 77.5946],
		[12.9716, 77.5946],
	],
};

export default function GeofenceForm() {
	const createGeofenceMutation = useCreateGeofence();

	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors },
		reset,
	} = useForm<GeofenceFormValues>({
		resolver: zodResolver(geofenceSchema),
		defaultValues,
	});

	const [coordinatesText, setCoordinatesText] = useState(
		JSON.stringify(defaultValues.coordinates, null, 2),
	);

	const [coordinateParseError, setCoordinateParseError] = useState("");

	const handleCoordinatesChange = (value: string) => {
		setCoordinatesText(value);

		try {
			const parsedCoordinates: unknown = JSON.parse(value);

			const result = z
				.array(z.tuple([z.number(), z.number()]))
				.safeParse(parsedCoordinates);

			if (!result.success) {
				setCoordinateParseError("Invalid coordinate format.");
				return;
			}

			setCoordinateParseError("");

			setValue("coordinates", result.data, {
				shouldValidate: true,
				shouldDirty: true,
			});
		} catch {
			setCoordinateParseError("Enter valid JSON coordinates.");
		}
	};

	const onSubmit = (data: GeofenceFormValues) => {
		createGeofenceMutation.mutate(data, {
			onSuccess: () => {
                reset(defaultValues);
                setCoordinatesText(
                    JSON.stringify(defaultValues.coordinates, null, 2)
                );
                setCoordinateParseError("");
            },
		});
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			style={{
				display: "flex",
				flexDirection: "column",
				gap: "16px",
				maxWidth: "600px",
			}}>
			<Typography variant="h6">Create Geofence</Typography>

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
				fullWidth>
				<MenuItem value="delivery_zone">Delivery Zone</MenuItem>
				<MenuItem value="restricted_zone">Restricted Zone</MenuItem>
				<MenuItem value="toll_zone">Toll Zone</MenuItem>
				<MenuItem value="customer_area">Customer Area</MenuItem>
			</TextField>

			<TextField
				label="Polygon Coordinates"
				multiline
				rows={6}
				value={coordinatesText}
				onChange={(event) => handleCoordinatesChange(event.target.value)}
				error={!!coordinateParseError || !!errors.coordinates}
				helperText={
					coordinateParseError ||
					errors.coordinates?.message ||
					"Enter coordinates as [latitude, longitude] pairs."
				}
				fullWidth
			/>

			<Button
				type="submit"
				variant="contained"
				disabled={createGeofenceMutation.isPending}>
				{createGeofenceMutation.isPending ? "Creating..." : "Create Geofence"}
			</Button>

			{createGeofenceMutation.isError && (
				<Typography color="error">
					Unable to create geofence. Please try again.
				</Typography>
			)}
		</form>
	);
}
