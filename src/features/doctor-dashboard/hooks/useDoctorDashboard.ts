import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addTreatment,
  completeVisit,
  deleteTreatment,
  getDoctorBookings,
  getDoctorVisits,
  getTreatments,
  startVisit,
  updateTreatment,
} from "../api/doctorDashboardApi";
import type {
  StartVisitInput,
  TreatmentInput,
} from "../types/doctorDashboard.types";
export const doctorDashboardKeys = {
  bookings: ["doctor-dashboard", "bookings"] as const,
  visits: ["doctor-dashboard", "visits"] as const,
  treatments: (id: string) => ["doctor-dashboard", "treatments", id] as const,
};
export const useDoctorBookings = () =>
  useQuery({
    queryKey: doctorDashboardKeys.bookings,
    queryFn: getDoctorBookings,
  });
export const useDoctorVisits = () =>
  useQuery({ queryKey: doctorDashboardKeys.visits, queryFn: getDoctorVisits });
export const useTreatments = (id: string) =>
  useQuery({
    queryKey: doctorDashboardKeys.treatments(id),
    queryFn: () => getTreatments(id),
    enabled: Boolean(id),
  });
export function useStartVisit() {
  const q = useQueryClient();
  return useMutation({
    mutationFn: (i: StartVisitInput) => startVisit(i),
    onSuccess: () => {
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.bookings });
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.visits });
    },
  });
}
export function useAddTreatment(id: string) {
  const q = useQueryClient();
  return useMutation({
    mutationFn: (i: TreatmentInput) => addTreatment(id, i),
    onSuccess: () => {
      void q.invalidateQueries({
        queryKey: doctorDashboardKeys.treatments(id),
      });
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.visits });
    },
  });
}
export function useUpdateTreatment(id: string) {
  const q = useQueryClient();
  return useMutation({
    mutationFn: ({
      treatmentId,
      input,
    }: {
      treatmentId: string;
      input: TreatmentInput;
    }) => updateTreatment(treatmentId, input),
    onSuccess: () => {
      void q.invalidateQueries({
        queryKey: doctorDashboardKeys.treatments(id),
      });
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.visits });
    },
  });
}
export function useDeleteTreatment(id: string) {
  const q = useQueryClient();
  return useMutation({
    mutationFn: deleteTreatment,
    onSuccess: () => {
      void q.invalidateQueries({
        queryKey: doctorDashboardKeys.treatments(id),
      });
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.visits });
    },
  });
}
export function useCompleteVisit() {
  const q = useQueryClient();
  return useMutation({
    mutationFn: completeVisit,
    onSuccess: () => {
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.bookings });
      void q.invalidateQueries({ queryKey: doctorDashboardKeys.visits });
    },
  });
}
