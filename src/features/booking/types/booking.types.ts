export type BookingStatus =
  "BOOKED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface BookingDoctor {
  id: string;
  name: string;
  specialization?: string | null;
  imageUrl?: string | null;
  doctorProfile?: {
    specialization?: string | null;
    imageUrl?: string | null;
  } | null;
}

export interface Booking {
  id: string;
  patientId: string;
  doctorId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  createdAt: string;
  doctor: BookingDoctor;
}

export interface CreateBookingDto {
  doctorId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
}

export interface CancelBookingVariables {
  bookingId: string;
  doctorId: string;
  bookingDate: string;
}
