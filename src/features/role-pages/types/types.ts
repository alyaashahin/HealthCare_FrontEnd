export interface Treatment {
  id: string;
  treatmentName: string;
  amount: string | number;
  notes: string | null;
}
export interface Visit {
  id: string;
  medicalNotes: string;
  diagnosis: string | null;
  totalAmount: string | number;
  completedAt: string | null;
  createdAt: string;
  booking: {
    bookingDate: string;
    startTime: string;
    endTime: string;
    status: string;
    doctor: { id: string; name: string };
    patient: { id: string; name: string; email: string };
  };
  treatments: Treatment[];
}
export interface DoctorProfile {
  id: string;
  userId: string;
  specialization: string;
  bio: string | null;
  imageUrl: string | null;
  phone: string | null;
  experienceYears: number | null;
}
export interface ProfileInput {
  specialization: string;
  bio: string;
  imageUrl: string;
  phone: string;
  experienceYears: number | null;
}
export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";
export interface Schedule {
  id: string;
  doctorId: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  durationInMinutes: number;
}
