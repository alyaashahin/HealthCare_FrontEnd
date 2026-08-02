export type DoctorBookingStatus =
  "BOOKED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export interface BookingPatient {
  id: string;
  name: string;
  email: string;
}
export interface DoctorBooking {
  id: string;
  doctorId: string;
  patientId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: DoctorBookingStatus;
  patient: BookingPatient;
}
export interface Treatment {
  id: string;
  visitId: string;
  treatmentName: string;
  amount: string | number;
  notes: string | null;
}
export interface StartVisitInput {
  bookingId: string;
  medicalNotes: string;
  diagnosis?: string | null;
}
export interface TreatmentInput {
  treatmentName: string;
  amount: string | number;
  notes?: string | null;
}
export interface DoctorVisit {
  id: string;
  bookingId: string;
  medicalNotes: string;
  diagnosis: string | null;
  totalAmount: string | number;
  completedAt: string | null;
  createdAt: string;
  booking: {
    id: string;
    doctorId: string;
    patientId: string;
    bookingDate: string;
    startTime: string;
    endTime: string;
    status: DoctorBookingStatus;
    patient: BookingPatient;
    doctor?: { id: string; name: string };
  };
  treatments: Treatment[];
}
