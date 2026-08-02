import { Alert, Button, Stack } from "@mui/material";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { PageContainer } from "../../../components/common/PageContainer";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingButton } from "../../../components/ui/LoadingButton";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { useDoctor } from "../../doctor/hooks/useDoctors";
import { BookingConfirmation } from "../components/BookingConfirmation";
import { useCreateBooking } from "../hooks/useBookings";

export function BookAppointmentPage() {
  const { doctorId = "" } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const snackbar = useSnackbar();
  const doctorQuery = useDoctor(doctorId);
  const bookingMutation = useCreateBooking();

  const bookingDate = searchParams.get("date") ?? "";
  const startTime = searchParams.get("startTime") ?? "";
  const endTime = searchParams.get("endTime") ?? "";
  const selectionIsValid = Boolean(bookingDate && startTime && endTime);

  const submitBooking = async () => {
    if (!selectionIsValid) {
      snackbar.show("Choose an available appointment first", "warning");
      navigate(`/doctors/${doctorId}`);
      return;
    }

    try {
      await bookingMutation.mutateAsync({
        doctorId,
        bookingDate,
        startTime,
        endTime,
      });

      snackbar.show("Appointment booked successfully", "success");
      navigate("/patient/bookings", { replace: true });
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };

  if (doctorQuery.isPending) {
    return (
      <PageContainer>
        <LoadingSkeleton count={2} />
      </PageContainer>
    );
  }

  if (doctorQuery.isError || !doctorQuery.data) {
    return (
      <PageContainer>
        <ErrorState
          message="The selected doctor could not be loaded."
          onRetry={() => void doctorQuery.refetch()}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionTitle
        eyebrow="CONFIRM APPOINTMENT"
        title="Review your booking"
        description="Confirm the doctor, date, and appointment time before submitting your booking."
      />

      <Stack spacing={3} maxWidth={820}>
        {!selectionIsValid && (
          <Alert severity="warning">
            The appointment selection is incomplete. Return to the doctor page
            and choose an available date and time.
          </Alert>
        )}

        <BookingConfirmation
          doctor={doctorQuery.data}
          bookingDate={bookingDate || "No date selected"}
          startTime={startTime || "--:--"}
          endTime={endTime || "--:--"}
        />

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate(`/doctors/${doctorId}`)}
          >
            Change appointment
          </Button>
          <LoadingButton
            loading={bookingMutation.isPending}
            disabled={!selectionIsValid}
            size="large"
            onClick={() => void submitBooking()}
          >
            Confirm booking
          </LoadingButton>
        </Stack>
      </Stack>
    </PageContainer>
  );
}
