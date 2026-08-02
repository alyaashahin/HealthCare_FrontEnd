import { Chip } from "@mui/material";
import type { BookingStatus } from "../types/booking.types";

const statusColors: Record<
  BookingStatus,
  "primary" | "warning" | "success" | "default"
> = {
  BOOKED: "primary",
  IN_PROGRESS: "warning",
  COMPLETED: "success",
  CANCELLED: "default",
};

export function BookingStatusChip({ status }: { status: BookingStatus }) {
  return (
    <Chip
      size="small"
      color={statusColors[status]}
      label={status.replaceAll("_", " ")}
      sx={{ fontWeight: 600 }}
    />
  );
}
