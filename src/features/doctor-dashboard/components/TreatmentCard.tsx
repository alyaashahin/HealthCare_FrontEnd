import {
  Box,
  Card,
  CardContent,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { DeleteOutlineRounded, EditRounded } from "@mui/icons-material";
import type { Treatment } from "../types/doctorDashboard.types";
export function TreatmentCard({
  treatment,
  onEdit,
  onDelete,
}: {
  treatment: Treatment;
  onEdit: (t: Treatment) => void;
  onDelete: (t: Treatment) => void;
}) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Stack direction="row" justifyContent="space-between" gap={2}>
          <Box>
            <Typography fontWeight={700}>{treatment.treatmentName}</Typography>
            <Typography color="text.secondary" variant="body2">
              {treatment.notes || "No treatment notes"}
            </Typography>
            <Typography color="primary" fontWeight={700} mt={1}>
              AED {Number(treatment.amount).toFixed(2)}
            </Typography>
          </Box>
          <Stack direction="row">
            <Tooltip title="Edit">
              <IconButton onClick={() => onEdit(treatment)}>
                <EditRounded />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton color="error" onClick={() => onDelete(treatment)}>
                <DeleteOutlineRounded />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
