import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type { Booking, CreateBookingDto } from "../types/booking.types";

export async function createBooking(input: CreateBookingDto): Promise<Booking> {
  const response = await apiClient.post<ApiResponse<Booking>>(
    endpoints.bookings.create,
    input,
  );

  return response.data.data;
}

export async function getMyBookings(): Promise<Booking[]> {
  const response = await apiClient.get<ApiResponse<Booking[]>>(
    endpoints.bookings.my,
  );

  return response.data.data;
}

export async function cancelBooking(bookingId: string): Promise<void> {
  await apiClient.delete(endpoints.bookings.cancel(bookingId));
}
