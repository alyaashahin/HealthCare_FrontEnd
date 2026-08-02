import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { DoctorBooking } from "../types/doctorDashboard.types";
export function StartVisitDialog({
  booking,
  loading,
  onClose,
  onSubmit,
}: {
  booking: DoctorBooking | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (medicalNotes: string, diagnosis: string) => void;
}) {
  const [notes, setNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  useEffect(() => {
    if (booking) {
      setNotes("");
      setDiagnosis("");
    }
  }, [booking]);
  return (
    <Dialog
      open={Boolean(booking)}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Start visit for {booking?.patient.name}</DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} mt={1}>
          <TextField
            label="Medical notes"
            required
            multiline
            minRows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <TextField
            label="Diagnosis (optional)"
            multiline
            minRows={2}
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5 }}>
        <Button disabled={loading} onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={loading || !notes.trim()}
          onClick={() => onSubmit(notes, diagnosis)}
        >
          {loading ? "Starting..." : "Start visit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
