import { useQuery } from "@tanstack/react-query";
import { getAvailableSlots, getDoctorById, getDoctors } from "../api/doctorApi";

export const doctorQueryKeys = {
  all: ["doctors"] as const,
  list: (search: string) => ["doctors", "list", search] as const,
  details: (doctorId: string) => ["doctors", "details", doctorId] as const,
  slots: (doctorId: string, date: string) =>
    ["doctors", "slots", doctorId, date] as const,
};

export function useDoctors(search = "") {
  return useQuery({
    queryKey: doctorQueryKeys.list(search),
    queryFn: () => getDoctors(search),
  });
}

export function useDoctor(doctorId: string) {
  return useQuery({
    queryKey: doctorQueryKeys.details(doctorId),
    queryFn: () => getDoctorById(doctorId),
    enabled: Boolean(doctorId),
  });
}

export function useAvailableSlots(doctorId: string, date: string) {
  return useQuery({
    queryKey: doctorQueryKeys.slots(doctorId, date),
    queryFn: () => getAvailableSlots(doctorId, date),
    enabled: Boolean(doctorId && date),
  });
}
