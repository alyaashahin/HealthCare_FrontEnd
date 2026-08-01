import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type { Doctor } from "../types/doctor.types";
export const getDoctors = async () => {
  const { data } = await apiClient.get<ApiResponse<Doctor[]>>(
    endpoints.doctors.all,
  );
  return data.data;
};
