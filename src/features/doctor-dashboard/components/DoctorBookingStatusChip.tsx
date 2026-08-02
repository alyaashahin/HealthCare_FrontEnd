import { Chip } from "@mui/material";
import type { DoctorBookingStatus } from "../types/doctorDashboard.types";

const colors: Record<
  DoctorBookingStatus,
  "primary" | "warning" | "success" | "default"
> = {
  BOOKED: "primary",
  IN_PROGRESS: "warning",
  COMPLETED: "success",
  CANCELLED: "default",
};

export function DoctorBookingStatusChip({
  status,
}: {
  status: DoctorBookingStatus;
}) {
  return (
    <Chip
      size="small"
      color={colors[status]}
      label={status.replaceAll("_", " ")}
      sx={{ fontWeight: 600 }}
    />
  );
}
