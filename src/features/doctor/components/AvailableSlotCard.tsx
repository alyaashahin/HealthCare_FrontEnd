import { Button } from "@mui/material";
import type { AvailableSlot } from "../types/doctor.types";

interface AvailableSlotCardProps {
  slot: AvailableSlot;
  selected: boolean;
  onSelect: (slot: AvailableSlot) => void;
}

export function AvailableSlotCard({
  slot,
  selected,
  onSelect,
}: AvailableSlotCardProps) {
  return (
    <Button
      variant={selected ? "contained" : "outlined"}
      onClick={() => onSelect(slot)}
      aria-pressed={selected}
      sx={{
        minHeight: 52,
        bgcolor: selected ? "primary.main" : "background.paper",
      }}
    >
      {slot.startTime} - {slot.endTime}
    </Button>
  );
}
