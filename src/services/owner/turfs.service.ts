import axiosSecure from "@/hooks/axiosSecure";
import type { Venue, VenueInput } from "@/types/owner";
export async function getTurf(id: string, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Venue }>(
    `/owner/turfs/${id}`,
    { signal },
  );
  return data.data;
}
export async function getMyTurfs(signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Venue[] }>("/owner/turfs", {
    signal,
  });

  return data.data;
}

export async function createTurf(values: VenueInput) {
  const { data } = await axiosSecure.post<{ data: Venue }>(
    "/owner/turfs",
    values,
  );
  return data.data;
}

export async function editTurf({
  id,
  values,
}: {
  id: string;
  values: VenueInput;
}) {
  const { data } = await axiosSecure.patch<{ data: Venue }>(
    `/owner/turfs/${id}`,
    values,
  );
  return data.data;
}

export async function requestDeactivation(id: string) {
  await axiosSecure.post(`/owner/turfs/${id}/deactivation`);
}

export async function deleteTurf(id: string) {
  await axiosSecure.delete(`/owner/turfs/${id}`);
}
