import axiosSecure from "@/hooks/axiosSecure";
import type {
  Analytics,
  DirectoryOverview,
  Filters,
  Report,
  UserUpdate,
  TurfUpdate,
} from "@/types/admin";
import { getActivityOverview } from "./report.service";

export async function getAdminOverview(
  signal: AbortSignal,
): Promise<Analytics> {
  const [response, activity] = await Promise.all([
    axiosSecure.get<{ data: DirectoryOverview }>("/admin/overview", { signal }),
    getActivityOverview(signal),
  ]);

  const { metrics, growth, users, turfs } = response.data.data;

  return {
    ...activity,
    users,
    turfs,
    metrics: { ...metrics, ...activity.metrics },
    charts: { ...activity.charts, growth },
  };
}

export async function getAllUsers(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/admin/users", {
    params,
    signal,
  });

  return data.data;
}

export async function getAllTurfs(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/admin/turfs", {
    params,
    signal,
  });

  return data.data;
}

export async function updateUser({ id, ...body }: UserUpdate) {
  await axiosSecure.patch(`/admin/users/${id}`, body);
}

export async function updateTurf({ id, action }: TurfUpdate) {
  await axiosSecure.patch(`/admin/turfs/${id}`, { action });
}
