import { z } from "zod";

export const vehicleSchema = z.object({
  vehicle_number: z
    .string()
    .trim()
    .min(1, "Vehicle number is required"),

  driver_name: z
    .string()
    .trim()
    .min(2, "Driver name must contain at least 2 characters"),

  vehicle_type: z.enum([
    "truck",
    "car",
    "van",
    "motorcycle",
  ]),

  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9]{10,15}$/,
      "Enter a valid phone number"
    ),
});

export type VehicleFormValues = z.infer<typeof vehicleSchema>;