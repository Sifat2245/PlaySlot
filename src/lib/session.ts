import "server-only";
import { cookies } from "next/headers";
import { getMe } from "@/services/auth.service";

export async function getSessionUser() {
  const token = (await cookies()).get("playslot_session")?.value;

  if (!token) return null;

  // Forward only the auth cookie, scoped to this request.
  try {
    return await getMe(undefined, "playslot_session=" + encodeURIComponent(token));
  } catch {
    // Keep Axios request headers out of server error logs.
    throw new Error("Unable to verify your PlaySlot session. Please try again.");
  }
}
