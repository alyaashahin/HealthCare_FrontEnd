import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { doctorQueryKeys } from "../../doctor/hooks/useDoctors";
import { cancelBooking, createBooking, getMyBookings } from "../api/bookingApi";
import type {
  CancelBookingVariables,
  CreateBookingDto,
} from "../types/booking.types";

export const bookingQueryKeys = {
  all: ["bookings"] as const,
  my: ["bookings", "my"] as const,
};

export function useMyBookings() {
  return useQuery({
    queryKey: bookingQueryKeys.my,
    queryFn: getMyBookings,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBooking,
    onSuccess: (_booking, input: CreateBookingDto) => {
      void queryClient.invalidateQueries({ queryKey: bookingQueryKeys.my });
      void queryClient.invalidateQueries({
        queryKey: doctorQueryKeys.slots(input.doctorId, input.bookingDate),
      });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (variables: CancelBookingVariables) => {
      await cancelBooking(variables.bookingId);
      return variables;
    },
    onSuccess: (variables) => {
      void queryClient.invalidateQueries({ queryKey: bookingQueryKeys.my });
      void queryClient.invalidateQueries({
        queryKey: doctorQueryKeys.slots(
          variables.doctorId,
          variables.bookingDate.slice(0, 10),
        ),
      });
    },
  });
}
