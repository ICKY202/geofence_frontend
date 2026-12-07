export const queryKeys = {
  vehicles: {
    all: ["vehicles"] as const,
    lists: () => [...queryKeys.vehicles.all, "list"] as const,
    detail: (id: string) =>
      [...queryKeys.vehicles.all, "detail", id] as const,
    location: (id: string) =>
      [...queryKeys.vehicles.all, "location", id] as const,
  },

  geofences: {
    all: ["geofences"] as const,
    lists: () => [...queryKeys.geofences.all, "list"] as const,
    detail: (id: string) =>
      [...queryKeys.geofences.all, "detail", id] as const,
  },

  alerts: {
    all: ["alerts"] as const,
    lists: () => [...queryKeys.alerts.all, "list"] as const,
  },

  violations: {
    all: ["violations"] as const,
    lists: () => [...queryKeys.violations.all, "list"] as const,
  },
};