import type { ListFilters, PlayerResponse } from "@/types/player";
import axiosSecure from "@/hooks/axiosSecure";
import type { BookingHold, SlotSelection } from "@/types/player/booking";

const path = "/player/bookings";

export async function getHold(turfId: string, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: BookingHold | null }>(
    path + "/hold",
    { params: { turfId }, signal },
  );
  return data.data;
}

export async function createBooking(values: SlotSelection & { phone: string }) {
  const { data } = await axiosSecure.post<{ data: BookingHold }>(path, values);
  return data.data;
}

export async function releaseHold(id: string) {
  await axiosSecure.delete(path + "/" + id + "/hold");
}

export async function getBookings(params: ListFilters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: PlayerResponse }>(
    "/player/bookings",
    { params, signal },
  );
  return data.data;
}
