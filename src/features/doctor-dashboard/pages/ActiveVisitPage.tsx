import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ConfirmDialog } from "../../../components/common/ConfirmDialog";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { TreatmentCard } from "../components/TreatmentCard";
import { TreatmentDialog } from "../components/TreatmentDialog";
import {
  useAddTreatment,
  useCompleteVisit,
  useDeleteTreatment,
  useDoctorVisits,
  useTreatments,
  useUpdateTreatment,
} from "../hooks/useDoctorDashboard";
import type { Treatment, TreatmentInput } from "../types/doctorDashboard.types";

export function ActiveVisitPage() {
  const { visitId = "" } = useParams();
  const navigate = useNavigate();
  const snackbar = useSnackbar();
  const visitsQuery = useDoctorVisits();
  const treatmentsQuery = useTreatments(visitId);
  const addMutation = useAddTreatment(visitId);
  const updateMutation = useUpdateTreatment(visitId);
  const deleteMutation = useDeleteTreatment(visitId);
  const completeMutation = useCompleteVisit();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Treatment | null>(null);
  const [deleting, setDeleting] = useState<Treatment | null>(null);
  const [completeOpen, setCompleteOpen] = useState(false);
  const visit = visitsQuery.data?.find((item) => item.id === visitId);
  const treatments = treatmentsQuery.data ?? visit?.treatments ?? [];
  const total = treatments.reduce((sum, item) => sum + Number(item.amount), 0);

  const saveTreatment = async (input: TreatmentInput) => {
    try {
      if (editing)
        await updateMutation.mutateAsync({ treatmentId: editing.id, input });
      else await addMutation.mutateAsync(input);
      snackbar.show(
        editing
          ? "Treatment updated successfully"
          : "Treatment added successfully",
        "success",
      );
      setDialogOpen(false);
      setEditing(null);
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };
  const removeTreatment = async () => {
    if (!deleting) return;
    try {
      await deleteMutation.mutateAsync(deleting.id);
      snackbar.show("Treatment deleted successfully", "success");
      setDeleting(null);
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };
  const finishVisit = async () => {
    try {
      await completeMutation.mutateAsync(visitId);
      snackbar.show("Visit completed successfully", "success");
      navigate("/doctor", { replace: true });
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };

  if (visitsQuery.isPending) return <LoadingSkeleton count={2} />;
  if (visitsQuery.isError)
    return (
      <ErrorState
        message="The visit could not be loaded."
        onRetry={() => void visitsQuery.refetch()}
      />
    );
  if (!visit)
    return <Alert severity="warning">The selected visit is unavailable.</Alert>;

  return (
    <Stack spacing={4}>
      <SectionTitle
        eyebrow="CLINICAL SESSION"
        title={`Visit: ${visit.booking.patient.name}`}
        description="Review medical notes and diagnosis, manage treatments, then complete the visit."
      />
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Box>
              <Typography variant="overline" color="primary">
                MEDICAL NOTES
              </Typography>
              <Typography>{visit.medicalNotes}</Typography>
            </Box>
            <Divider />
            <Box>
              <Typography variant="overline" color="primary">
                DIAGNOSIS
              </Typography>
              <Typography>
                {visit.diagnosis || "No diagnosis recorded"}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        gap={2}
      >
        <Box>
          <Typography variant="h5">Treatments</Typography>
          <Typography color="text.secondary">
            At least one treatment is required before completing the visit.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRounded />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Add treatment
        </Button>
      </Stack>
      {treatmentsQuery.isPending ? (
        <LoadingSkeleton count={2} />
      ) : treatmentsQuery.isError ? (
        <ErrorState
          message="Treatments could not be loaded."
          onRetry={() => void treatmentsQuery.refetch()}
        />
      ) : treatments.length ? (
        <Stack spacing={2}>
          {treatments.map((item) => (
            <TreatmentCard
              key={item.id}
              treatment={item}
              onEdit={(value) => {
                setEditing(value);
                setDialogOpen(true);
              }}
              onDelete={setDeleting}
            />
          ))}
        </Stack>
      ) : (
        <EmptyState
          title="No treatments added"
          description="Add the first treatment to continue the clinical workflow."
        />
      )}
      <Card sx={{ bgcolor: "primary.main", color: "primary.contrastText" }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="h6">Visit total</Typography>
            <Typography variant="h5">AED {total.toFixed(2)}</Typography>
          </Stack>
        </CardContent>
      </Card>
      <Button
        size="large"
        color="success"
        variant="contained"
        startIcon={<CheckCircleRounded />}
        disabled={treatments.length === 0}
        onClick={() => setCompleteOpen(true)}
      >
        Complete visit
      </Button>
      <TreatmentDialog
        open={dialogOpen}
        treatment={editing}
        loading={addMutation.isPending || updateMutation.isPending}
        onClose={() => {
          setDialogOpen(false);
          setEditing(null);
        }}
        onSubmit={(input) => void saveTreatment(input)}
      />
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete treatment?"
        description="The visit total will be recalculated automatically."
        cancelText="Keep treatment"
        confirmText="Delete treatment"
        loadingText="Deleting..."
        loading={deleteMutation.isPending}
        onClose={() => setDeleting(null)}
        onConfirm={() => void removeTreatment()}
      />

      <ConfirmDialog
        open={completeOpen}
        title="Complete this visit?"
        description="The booking status will change to COMPLETED and the clinical visit will be closed."
        cancelText="Keep visit"
        confirmText="Complete visit"
        loadingText="Completing..."
        loading={completeMutation.isPending}
        onClose={() => setCompleteOpen(false)}
        onConfirm={() => void finishVisit()}
      />
    </Stack>
  );
}
