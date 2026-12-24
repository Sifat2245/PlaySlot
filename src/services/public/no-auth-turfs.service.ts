import axiosPublic from "@/hooks/axiosPublic";
import type { Turf } from "@/types/turfs";

export async function getPublicTurfs() {
  const { data } = await axiosPublic.get<{ data: Turf[] }>("/turfs");
  return data.data;
}

export async function getPublicTurf(slug: string, signal?: AbortSignal) {
  const { data, status } = await axiosPublic.get<{ data: Turf }>(
    "/turfs/" + encodeURIComponent(slug),
    {
      signal,
      validateStatus: (code) => code === 200 || code === 404,
    },
  );
  return status === 404 ? null : data.data;
}
