import axiosSecure from "@/hooks/axiosSecure";
import type { CalendarCell, SlotCommand } from "@/types/owner";

export async function getSlots(id: string, date: string, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{
    data: Record<string, CalendarCell>;
  }>(`/owner/turfs/${id}/slots`, { params: { date }, signal });
  return data.data;
}

export async function updateSlots({
  id,
  action,
  ...body
}: SlotCommand): Promise<string> {
  const path = `/owner/turfs/${id}/slots`;
  switch (action) {
    case "generate":
      return (await axiosSecure.post(path + "/generate", body)).data.message;
    case "create":
      return (await axiosSecure.post(path, body)).data.message;
    case "edit":
      return (await axiosSecure.patch(path, body)).data.message;
    case "remove":
      return (await axiosSecure.delete(path, { data: body })).data.message;
    case "block":
      return (await axiosSecure.post(path + "/block", body)).data.message;
    case "unblock":
      return (await axiosSecure.post(path + "/unblock", body)).data.message;
  }
}
