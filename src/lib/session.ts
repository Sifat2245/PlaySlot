import "server-only";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { getMe } from "@/services/auth.service";

export async function hasSessionCookie() {
  return Boolean((await cookies()).get("playslot_session")?.value);
}

export async function getSessionUser(request?: NextRequest) {
  const jar = request?.cookies ?? (await cookies());
  const token = jar.get("playslot_session")?.value;

  if (!token) return null;

  // Forward only the auth cookie, scoped to this request.
  try {
    return await getMe(undefined, "playslot_session=" + encodeURIComponent(token));
  } catch {
    // Keep Axios request headers out of server error logs.
    throw new Error("Unable to verify your PlaySlot session. Please try again.");
  }
}
