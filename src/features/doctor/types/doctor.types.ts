export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  bio: string | null;
  imageUrl: string | null;
  experienceYears: number | null;
}

export interface AvailableSlot {
  startTime: string;
  endTime: string;
}
