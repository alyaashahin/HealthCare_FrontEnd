export interface FinanceTreatment {
  id: string;
  visitId: string;
  treatmentName: string;
  amount: string | number;
  notes: string | null;
}

export interface FinancePerson {
  id: string;
  name: string;
  email?: string;
}

export interface FinanceVisit {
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
    status: "BOOKED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
    doctor: FinancePerson;
    patient: FinancePerson;
  };
  treatments: FinanceTreatment[];
}

export interface FinanceVisitFilters {
  visitId?: string;
  doctorName?: string;
  patientName?: string;
}
