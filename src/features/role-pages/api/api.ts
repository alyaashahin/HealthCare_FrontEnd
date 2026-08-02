import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type {
  DoctorProfile,
  ProfileInput,
  Schedule,
  Visit,
} from "../types/types";

const data = <T>(response: { data: ApiResponse<T> }) => response.data.data;

const timeOnly = (value: string) => {
  const match = value.match(/T(\d{2}:\d{2})/) || value.match(/^(\d{2}:\d{2})/);
  return match?.[1] ?? value.slice(0, 5);
};

const normalizeSchedule = (schedule: Schedule): Schedule => ({
  ...schedule,
  startTime: timeOnly(schedule.startTime),
  endTime: timeOnly(schedule.endTime),
});

export const getPatientVisits = async () =>
  data(await apiClient.get<ApiResponse<Visit[]>>(endpoints.patientVisits.my));

export const getDoctorVisits = async () =>
  data(
    await apiClient.get<ApiResponse<Visit[]>>(endpoints.doctorDashboard.visits),
  );

export const getProfile = async () =>
  data(
    await apiClient.get<ApiResponse<DoctorProfile>>(endpoints.doctorProfile.me),
  );

export const saveProfile = async (input: ProfileInput, exists: boolean) =>
  data(
    exists
      ? await apiClient.patch<ApiResponse<DoctorProfile>>(
          endpoints.doctorProfile.update,
          input,
        )
      : await apiClient.post<ApiResponse<DoctorProfile>>(
          endpoints.doctorProfile.create,
          input,
        ),
  );

export const getSchedules = async () =>
  (
    data(
      await apiClient.get<ApiResponse<Schedule[]>>(
        endpoints.doctorSchedules.my,
      ),
    ) ?? []
  ).map(normalizeSchedule);

export const createSchedule = async (input: Omit<Schedule, "id">) =>
  normalizeSchedule(
    data(
      await apiClient.post<ApiResponse<Schedule>>(
        endpoints.doctorSchedules.create,
        {
          dayOfWeek: input.dayOfWeek,
          startTime: timeOnly(input.startTime),
          endTime: timeOnly(input.endTime),
          durationInMinutes: input.durationInMinutes,
        },
      ),
    ),
  );

export const updateSchedule = async (
  scheduleId: string,
  input: Omit<Schedule, "id">,
) =>
  normalizeSchedule(
    data(
      await apiClient.patch<ApiResponse<Schedule>>(
        endpoints.doctorSchedules.update(scheduleId),
        {
          dayOfWeek: input.dayOfWeek,
          startTime: timeOnly(input.startTime),
          endTime: timeOnly(input.endTime),
          durationInMinutes: input.durationInMinutes,
        },
      ),
    ),
  );

export const deleteSchedule = async (scheduleId: string) => {
  await apiClient.delete(endpoints.doctorSchedules.delete(scheduleId));
};
