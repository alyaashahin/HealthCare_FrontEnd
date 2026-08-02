import { Alert, Box, Stack } from "@mui/material";
import { useState } from "react";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { ActiveVisitCard } from "../components/ActiveVisitCard";
import { DoctorBookingCard } from "../components/DoctorBookingCard";
import { StartVisitDialog } from "../components/StartVisitDialog";
import {
  useDoctorBookings,
  useDoctorVisits,
  useStartVisit,
} from "../hooks/useDoctorDashboard";
import { sortDoctorBookings } from "../services/doctorDashboardMapper";
import type { DoctorBooking } from "../types/doctorDashboard.types";

export function DoctorDashboardPage() {
  const bookingsQuery = useDoctorBookings();
  const visitsQuery = useDoctorVisits();
  const startMutation = useStartVisit();
  const snackbar = useSnackbar();
  const [selectedBooking, setSelectedBooking] = useState<DoctorBooking | null>(
    null,
  );
  const activeVisit = visitsQuery.data?.find(
    (visit) => visit.booking.status === "IN_PROGRESS" && !visit.completedAt,
  );

  const startVisit = async (medicalNotes: string, diagnosis: string) => {
    if (!selectedBooking) return;
    try {
      await startMutation.mutateAsync({
        bookingId: selectedBooking.id,
        medicalNotes,
        diagnosis: diagnosis.trim() || null,
      });
      snackbar.show("Patient visit started successfully", "success");
      setSelectedBooking(null);
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };

  const isLoading = bookingsQuery.isPending || visitsQuery.isPending;
  const hasError = bookingsQuery.isError || visitsQuery.isError;

  return (
    <Stack spacing={5}>
      <Box>
        <SectionTitle
          eyebrow="DOCTOR WORKSPACE"
          title="Today's patient workflow"
          description="Review assigned bookings, start one patient visit, and continue the active clinical session."
        />
        {activeVisit && <ActiveVisitCard visit={activeVisit} />}
      </Box>
      <Box>
        <SectionTitle
          eyebrow="APPOINTMENTS"
          title="Patient bookings"
          description="Patient information is loaded from the authenticated doctor's booking endpoint. No doctor ID is entered manually."
        />
        {activeVisit && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            A visit is already in progress. Complete it before starting another
            patient visit.
          </Alert>
        )}
        {isLoading ? (
          <LoadingSkeleton count={3} />
        ) : hasError ? (
          <ErrorState
            message="The doctor workspace could not be loaded."
            onRetry={() => {
              void bookingsQuery.refetch();
              void visitsQuery.refetch();
            }}
          />
        ) : bookingsQuery.data?.length ? (
          <Stack spacing={2.5}>
            {sortDoctorBookings(bookingsQuery.data).map((booking) => (
              <DoctorBookingCard
                key={booking.id}
                booking={booking}
                hasActiveVisit={Boolean(activeVisit)}
                starting={
                  startMutation.isPending &&
                  startMutation.variables?.bookingId === booking.id
                }
                onStartVisit={setSelectedBooking}
              />
            ))}
          </Stack>
        ) : (
          <EmptyState
            title="No patient bookings"
            description="Bookings assigned to the authenticated doctor will appear here."
          />
        )}
      </Box>
      <StartVisitDialog
        booking={selectedBooking}
        loading={startMutation.isPending}
        onClose={() => setSelectedBooking(null)}
        onSubmit={(notes, diagnosis) => void startVisit(notes, diagnosis)}
      />
    </Stack>
  );
}
