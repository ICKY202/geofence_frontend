import { z } from "zod";

const coordinateSchema = z.tuple([
  z.number().min(-90).max(90),
  z.number().min(-180).max(180),
]);

export const geofenceSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),

  description: z.string().optional(),

  category: z.enum([
    "delivery_zone",
    "restricted_zone",
    "toll_zone",
    "customer_area",
  ]),

  coordinates: z
    .array(coordinateSchema)
    .min(4, "A polygon requires at least 4 coordinates, including the closing point")
    .refine(
      (coordinates) => {
        const first = coordinates[0];
        const last = coordinates[coordinates.length - 1];

        return first?.[0] === last?.[0] && first?.[1] === last?.[1];
      },
      "Polygon must be closed. First and last coordinates must match."
    )
    .refine(
      (coordinates) => {
        const vertices = coordinates.slice(0, -1);
        const uniqueVertices = new Set(
          vertices.map(([lat, lng]) => `${lat},${lng}`)
        );

        return uniqueVertices.size >= 3;
      },
      "Polygon must contain at least 3 unique vertices"
    ),
});

export type GeofenceFormValues = z.infer<typeof geofenceSchema>;