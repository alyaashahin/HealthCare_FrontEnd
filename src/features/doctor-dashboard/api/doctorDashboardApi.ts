import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type {
  DoctorBooking,
  DoctorVisit,
  StartVisitInput,
  Treatment,
  TreatmentInput,
} from "../types/doctorDashboard.types";
export async function getDoctorBookings(): Promise<DoctorBooking[]> {
  const r = await apiClient.get<ApiResponse<DoctorBooking[]>>(
    endpoints.doctorDashboard.bookings,
  );
  return r.data.data;
}
export async function startVisit(input: StartVisitInput): Promise<DoctorVisit> {
  const { bookingId, ...body } = input;
  const r = await apiClient.post<ApiResponse<DoctorVisit>>(
    endpoints.doctorDashboard.startVisit(bookingId),
    body,
  );
  return r.data.data;
}
export async function getDoctorVisits(): Promise<DoctorVisit[]> {
  const r = await apiClient.get<ApiResponse<DoctorVisit[]>>(
    endpoints.doctorDashboard.visits,
  );
  return r.data.data;
}
export async function getTreatments(visitId: string): Promise<Treatment[]> {
  const r = await apiClient.get<ApiResponse<Treatment[]>>(
    endpoints.doctorDashboard.treatments(visitId),
  );
  return r.data.data;
}
export async function addTreatment(
  visitId: string,
  input: TreatmentInput,
): Promise<Treatment> {
  const r = await apiClient.post<ApiResponse<Treatment>>(
    endpoints.doctorDashboard.treatments(visitId),
    input,
  );
  return r.data.data;
}
export async function updateTreatment(
  id: string,
  input: TreatmentInput,
): Promise<Treatment> {
  const r = await apiClient.patch<ApiResponse<Treatment>>(
    endpoints.doctorDashboard.treatment(id),
    input,
  );
  return r.data.data;
}
export async function deleteTreatment(id: string): Promise<void> {
  await apiClient.delete(endpoints.doctorDashboard.treatment(id));
}
export async function completeVisit(visitId: string): Promise<DoctorVisit> {
  const r = await apiClient.post<ApiResponse<DoctorVisit>>(
    endpoints.doctorDashboard.completeVisit(visitId),
  );
  return r.data.data;
}
