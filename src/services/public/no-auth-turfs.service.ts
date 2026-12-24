import axiosPublic from "@/hooks/axiosPublic";
import type { Turf, TurfPage, TurfFilterOptions } from "@/types/turfs";

export async function getPublicTurfs(query: string, signal?: AbortSignal) {
  const { data } = await axiosPublic.get<TurfPage>("/turfs", {
    params: new URLSearchParams(query),
    signal,
  });
  return data;
}

export async function getTurfFilters(signal: AbortSignal) {
  const { data } = await axiosPublic.get<{ data: TurfFilterOptions }>(
    "/turfs/options/filters",
    { signal },
  );
  return data.data;
}

export async function getTurfAreas() {
  const { data } = await axiosPublic.get<{ data: { area: string }[] }>(
    "/turfs/options/areas",
  );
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
