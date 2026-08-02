import { Box } from "@mui/material";
import type { AvailableSlot } from "../types/doctor.types";
import { AvailableSlotCard } from "./AvailableSlotCard";

interface SlotsGridProps {
  slots: AvailableSlot[];
  selectedSlot: AvailableSlot | null;
  onSelect: (slot: AvailableSlot) => void;
}

export function SlotsGrid({ slots, selectedSlot, onSelect }: SlotsGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 1.5,
      }}
    >
      {slots.map((slot) => (
        <AvailableSlotCard
          key={`${slot.startTime}-${slot.endTime}`}
          slot={slot}
          selected={
            selectedSlot?.startTime === slot.startTime &&
            selectedSlot.endTime === slot.endTime
          }
          onSelect={onSelect}
        />
      ))}
    </Box>
  );
}
