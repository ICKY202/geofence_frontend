export const isLocationStale = (
  timestamp: string,
  thresholdMs = 30000
): boolean => {
  const locationTime = new Date(timestamp).getTime();

  if (!Number.isFinite(locationTime)) {
    return true;
  }

  const age = Date.now() - locationTime;

  return age > thresholdMs || age < -5000;
};