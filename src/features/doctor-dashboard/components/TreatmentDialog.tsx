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
import type { Treatment } from "../types/doctorDashboard.types";
export function TreatmentDialog({
  open,
  treatment,
  loading,
  onClose,
  onSubmit,
}: {
  open: boolean;
  treatment: Treatment | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (v: {
    treatmentName: string;
    amount: string;
    notes: string;
  }) => void;
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  useEffect(() => {
    setName(treatment?.treatmentName ?? "");
    setAmount(treatment ? String(treatment.amount) : "");
    setNotes(treatment?.notes ?? "");
  }, [treatment, open]);
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {treatment ? "Edit treatment" : "Add treatment"}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5} mt={1}>
          <TextField
            label="Treatment name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Amount"
            required
            type="number"
            inputProps={{ min: 0.01, step: 0.01 }}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <TextField
            label="Notes (optional)"
            multiline
            minRows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5 }}>
        <Button disabled={loading} onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={loading || !name.trim() || Number(amount) <= 0}
          onClick={() =>
            onSubmit({ treatmentName: name.trim(), amount, notes })
          }
        >
          {loading ? "Saving..." : "Save treatment"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
