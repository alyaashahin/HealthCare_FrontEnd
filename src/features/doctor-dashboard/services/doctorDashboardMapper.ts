import type {
  DoctorBooking,
  DoctorVisit,
  BookingPatient,
} from "../types/doctorDashboard.types";
export function getVisitPatient(visit: DoctorVisit): BookingPatient | null {
  return visit.booking?.patient ?? null;
}
export function sortDoctorBookings(bookings: DoctorBooking[]): DoctorBooking[] {
  return [...bookings].sort((a, b) =>
    `${a.bookingDate}-${a.startTime}`.localeCompare(
      `${b.bookingDate}-${b.startTime}`,
    ),
  );
}
