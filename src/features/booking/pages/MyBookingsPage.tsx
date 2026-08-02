import AddRounded from "@mui/icons-material/AddRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import { Button, Chip, Stack } from "@mui/material";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { ConfirmDialog } from "../../../components/common/ConfirmDialog";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { BookingCard } from "../components/BookingCard";
import { useCancelBooking, useMyBookings } from "../hooks/useBookings";
import type { Booking, BookingStatus } from "../types/booking.types";
type Filter = "ALL" | BookingStatus;
const filters: Filter[] = [
  "ALL",
  "BOOKED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
];
export function MyBookingsPage() {
  const bookingsQuery = useMyBookings(),
    cancelMutation = useCancelBooking(),
    snackbar = useSnackbar();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null),
    [filter, setFilter] = useState<Filter>("ALL");
  const bookings = useMemo(
    () =>
      [...(bookingsQuery.data ?? [])]
        .sort((a, b) => {
          const date =
            dayjs(b.bookingDate).valueOf() - dayjs(a.bookingDate).valueOf();
          return date || b.startTime.localeCompare(a.startTime);
        })
        .filter((b) => filter === "ALL" || b.status === filter),
    [bookingsQuery.data, filter],
  );
  const confirmCancellation = async () => {
    if (!selectedBooking) return;
    try {
      await cancelMutation.mutateAsync({
        bookingId: selectedBooking.id,
        doctorId: selectedBooking.doctorId,
        bookingDate: selectedBooking.bookingDate,
      });
      snackbar.show("Appointment cancelled successfully", "success");
      setSelectedBooking(null);
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  };
  return (
    <Stack spacing={2.5}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ md: "flex-end" }}
        gap={2}
      >
        <SectionTitle
          eyebrow="PATIENT DASHBOARD"
          title="My appointments"
          description="Latest appointments first. Filter the list and manage upcoming bookings."
        />
        <Button
          component={RouterLink}
          to="/doctors"
          variant="contained"
          startIcon={<AddRounded />}
          sx={{ mb: { md: 4 }, borderRadius: 3, px: 2.5 }}
        >
          Book new appointment
        </Button>
      </Stack>
      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        alignItems="center"
      >
        <TuneRounded color="action" />
        {filters.map((item) => (
          <Chip
            key={item}
            clickable
            label={item === "ALL" ? "All" : item.replace("_", " ")}
            color={filter === item ? "primary" : "default"}
            variant={filter === item ? "filled" : "outlined"}
            onClick={() => setFilter(item)}
            sx={{ fontWeight: 700 }}
          />
        ))}
      </Stack>
      {bookingsQuery.isPending ? (
        <LoadingSkeleton count={3} />
      ) : bookingsQuery.isError ? (
        <ErrorState
          message="Your appointments could not be loaded."
          onRetry={() => void bookingsQuery.refetch()}
        />
      ) : bookings.length ? (
        <Stack spacing={2}>
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={setSelectedBooking}
            />
          ))}
        </Stack>
      ) : (
        <EmptyState
          title="No matching appointments"
          description="Choose another filter or book a new appointment with one of our doctors."
        />
      )}
      <ConfirmDialog
        open={Boolean(selectedBooking)}
        title="Cancel this appointment?"
        description="The appointment will become available to other patients."
        loading={cancelMutation.isPending}
        onClose={() => setSelectedBooking(null)}
        onConfirm={() => void confirmCancellation()}
      />
    </Stack>
  );
}
