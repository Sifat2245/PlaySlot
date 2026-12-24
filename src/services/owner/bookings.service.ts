import axiosSecure from "@/hooks/axiosSecure";
import type { BookingCommand, BookingFilters, Results } from "@/types/owner";

export async function getBookings(
  params: Partial<BookingFilters>,
  signal: AbortSignal,
) {
  const { data } = await axiosSecure.get<{ data: Results }>("/owner/bookings", {
    params,
    signal,
  });
  return data.data;
}

export async function bookForPlayer(
  body: Extract<BookingCommand, { action: "book" }>,
) {
  const { data } = await axiosSecure.post<{ message: string }>(
    "/owner/bookings",
    body,
  );
  return data.message;
}

export async function updateBooking({
  id,
  ...body
}: Exclude<BookingCommand, { action: "book" }>) {
  const { data } = await axiosSecure.patch<{ message: string }>(
    `/owner/bookings/${id}`,
    body,
  );
  return data.message;
}
