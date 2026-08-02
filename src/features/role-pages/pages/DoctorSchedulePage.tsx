import {
  AccessTimeRounded,
  AddRounded,
  CalendarMonthRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ConfirmDialog } from "../../../components/common/ConfirmDialog";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { useAuth } from "../../auth/hooks/useAuth";
import {
  createSchedule,
  deleteSchedule,
  getSchedules,
  updateSchedule,
} from "../api/api";
import type { DayOfWeek, Schedule } from "../types/types";
const days: DayOfWeek[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];
const blank = (doctorId: string): Omit<Schedule, "id"> => ({
  doctorId,
  dayOfWeek: "MONDAY",
  startTime: "09:00",
  endTime: "17:00",
  durationInMinutes: 30,
});
export function DoctorSchedulePage() {
  const auth = useAuth(),
    doctorId = auth.user?.id ?? "",
    snack = useSnackbar(),
    qc = useQueryClient();
  const q = useQuery({
    queryKey: ["doctor-schedules", doctorId],
    queryFn: getSchedules,
    enabled: Boolean(doctorId),
  });
  const [open, setOpen] = useState(false),
    [editing, setEditing] = useState<Schedule | null>(null),
    [form, setForm] = useState(blank(doctorId)),
    [removing, setRemoving] = useState<Schedule | null>(null);
  const close = () => {
    setOpen(false);
    setEditing(null);
  };
  const show = (item?: Schedule) => {
    setEditing(item ?? null);
    setForm(
      item
        ? {
            doctorId,
            dayOfWeek: item.dayOfWeek,
            startTime: item.startTime,
            endTime: item.endTime,
            durationInMinutes: item.durationInMinutes,
          }
        : blank(doctorId),
    );
    setOpen(true);
  };
  const save = useMutation({
    mutationFn: () =>
      editing
        ? updateSchedule(editing.id, { ...form, doctorId })
        : createSchedule({ ...form, doctorId }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["doctor-schedules", doctorId] });
      close();
      snack.show(editing ? "Schedule updated" : "Schedule created", "success");
    },
    onError: (e) => snack.show(getErrorMessage(e), "error"),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteSchedule(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["doctor-schedules", doctorId] });
      setRemoving(null);
      snack.show("Schedule deleted", "success");
    },
    onError: (e) => snack.show(getErrorMessage(e), "error"),
  });
  const invalid =
    !doctorId ||
    form.startTime >= form.endTime ||
    !Number.isInteger(form.durationInMinutes) ||
    form.durationInMinutes <= 0;
  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "flex-end" }}
        gap={2}
      >
        <SectionTitle
          eyebrow="DOCTOR SCHEDULE"
          title="Weekly working hours"
          description="Add the periods patients can use when booking appointments."
        />
        <Button
          variant="contained"
          startIcon={<AddRounded />}
          onClick={() => show()}
          disabled={!doctorId}
          sx={{ borderRadius: 2.5 }}
        >
          Add working hours
        </Button>
      </Stack>
      {!doctorId && (
        <Alert severity="error">
          The logged-in doctor ID is missing. Log out and sign in again with a
          doctor account.
        </Alert>
      )}
      {q.isPending ? (
        <LoadingSkeleton count={3} />
      ) : q.isError ? (
        <ErrorState
          message={getErrorMessage(q.error)}
          onRetry={() => void q.refetch()}
        />
      ) : q.data?.length ? (
        <Grid container spacing={2}>
          {q.data.map((s) => (
            <Grid key={s.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  boxShadow: "0 8px 24px rgba(15,23,42,.06)",
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                  >
                    <Box>
                      <Typography
                        variant="overline"
                        color="primary.main"
                        fontWeight={800}
                      >
                        WORKING DAY
                      </Typography>
                      <Typography variant="h6" fontWeight={800}>
                        {s.dayOfWeek.charAt(0) +
                          s.dayOfWeek.slice(1).toLowerCase()}
                      </Typography>
                    </Box>
                    <Stack direction="row">
                      <IconButton
                        aria-label="Edit schedule"
                        onClick={() => show(s)}
                      >
                        <EditRounded />
                      </IconButton>
                      <IconButton
                        aria-label="Delete schedule"
                        onClick={() => setRemoving(s)}
                      >
                        <DeleteOutlineRounded />
                      </IconButton>
                    </Stack>
                  </Stack>
                  <Stack spacing={1.2} mt={2}>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      color="text.secondary"
                    >
                      <AccessTimeRounded fontSize="small" />
                      <Typography>
                        {s.startTime} - {s.endTime}
                      </Typography>
                    </Stack>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      color="text.secondary"
                    >
                      <CalendarMonthRounded fontSize="small" />
                      <Typography>
                        {s.durationInMinutes} minutes per appointment
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <EmptyState
          title="No working hours yet"
          description="Add a schedule, then open the public doctor page to test the generated available slots."
        />
      )}
      <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
        <DialogTitle>
          {editing ? "Edit working hours" : "Add working hours"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ pt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField
                select
                fullWidth
                label="Day"
                value={form.dayOfWeek}
                onChange={(e) =>
                  setForm({ ...form, dayOfWeek: e.target.value as DayOfWeek })
                }
              >
                {days.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d.charAt(0) + d.slice(1).toLowerCase()}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type="time"
                label="Start time"
                slotProps={{ inputLabel: { shrink: true } }}
                value={form.startTime}
                onChange={(e) =>
                  setForm({ ...form, startTime: e.target.value })
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type="time"
                label="End time"
                slotProps={{ inputLabel: { shrink: true } }}
                value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                type="number"
                label="Appointment duration in minutes"
                value={form.durationInMinutes}
                slotProps={{ htmlInput: { min: 5, step: 5 } }}
                onChange={(e) =>
                  setForm({
                    ...form,
                    durationInMinutes: Number(e.target.value),
                  })
                }
                helperText="Example: 30 creates one appointment every 30 minutes."
              />
            </Grid>
            {form.startTime >= form.endTime && (
              <Grid size={{ xs: 12 }}>
                <Alert severity="warning">
                  End time must be later than start time.
                </Alert>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={close}>Cancel</Button>
          <Button
            variant="contained"
            disabled={invalid || save.isPending}
            onClick={() => save.mutate()}
          >
            {save.isPending ? "Saving..." : "Save schedule"}
          </Button>
        </DialogActions>
      </Dialog>
      <ConfirmDialog
        open={Boolean(removing)}
        title="Delete this schedule?"
        description="Patients will no longer see appointment slots from this working period."
        loading={remove.isPending}
        onClose={() => setRemoving(null)}
        onConfirm={() => removing && remove.mutate(removing.id)}
      />
    </Stack>
  );
}
