import { Chip } from "@mui/material";

interface StatusChipProps {
  status: string;
}

export default function StatusChip({
  status,
}: StatusChipProps) {
  const normalizedStatus = status.toLowerCase();

  const color =
    normalizedStatus === "active" ||
    normalizedStatus === "inside"
      ? "success"
      : normalizedStatus === "inactive" ||
          normalizedStatus === "outside"
        ? "default"
        : "warning";

  return (
    <Chip
      label={status}
      color={color}
      size="small"
    />
  );
}