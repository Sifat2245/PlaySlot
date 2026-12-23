import {
  keepPreviousData,
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { Filters } from "@/types/admin";
export function useRegistry<T>(
  view: string,
  params: Filters = {},
  scope: "admin" | "owner" = "admin",
) {
  return useQuery<T>({
    queryKey: [scope, view, params],
    queryFn: async ({ signal }) => {
      const res = await fetch(
        "/api/" + scope + "?" + new URLSearchParams({ ...params, view }),
        { signal, cache: "no-store" },
      );
      if (res.status === 403) window.location.replace("/login");
      if (!res.ok) throw Error("Could not load the report.");
      return res.json();
    },
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
  });
}
export function useDecision(turf: boolean, close: () => void) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const res = await fetch(turf ? "/api/admin/turfs" : "/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (!res.ok) throw Error(result.error);
      if (result.logout) window.location.replace("/login");
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ["admin"] });
      close();
    },
  });
}
