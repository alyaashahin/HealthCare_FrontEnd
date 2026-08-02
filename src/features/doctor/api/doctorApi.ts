import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type { AvailableSlot, Doctor } from "../types/doctor.types";

export async function getDoctors(search?: string): Promise<Doctor[]> {
  const response = await apiClient.get<ApiResponse<Doctor[]>>(
    endpoints.doctors.all,
    {
      params: {
        search: search?.trim() || undefined,
      },
    },
  );

  return response.data.data;
}

export async function getDoctorById(doctorId: string): Promise<Doctor> {
  const response = await apiClient.get<ApiResponse<Doctor>>(
    endpoints.doctors.byId(doctorId),
  );

  return response.data.data;
}

export async function getAvailableSlots(
  doctorId: string,
  date: string,
): Promise<AvailableSlot[]> {
  const response = await apiClient.get<ApiResponse<AvailableSlot[]>>(
    endpoints.doctors.availableSlots(doctorId),
    {
      params: { date },
    },
  );

  return response.data.data;
}
