import { NextRequest, NextResponse } from "next/server";
import {
  sessionKey,
  ownerSession,
  forgetOwner,
  roleId,
  renewSession,
} from "@/lib/owner/session";
import { demoBookings } from "@/dummy-data/player/bookings";

// Demo accounts share a browser-local business so switching to admin can review its requests.
export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new NextResponse(null, { status: 415 });
  const data = await request.json().catch(() => null);
  const account = data?.role === "player" || data?.role === "owner";
  const valid =
    data?.action === "logout" ||
    (data?.action === "login" && (account || data.role === "admin")) ||
    (data?.action === "delete" && account);
  if (!valid) return new NextResponse(null, { status: 400 });
  const current = ownerSession(request.cookies.get(sessionKey)?.value);
  if (data.action === "login") {
    const { users } = current.store.platform;
    const email =
      typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    const member =
      users.find((u) => u.email.toLowerCase() === email) ??
      users.find((u) => u.id === data.role);
    if (!member || member.block || roleId(member.role) !== data.role)
      return NextResponse.json(
        {
          error: member?.block
            ? "This account is blocked."
            : "Choose the role assigned to this demo account.",
        },
        { status: 403 },
      );
    current.store.platform.current = member.id;
  }
  const response = NextResponse.json({ ok: true });
  if (data.action === "delete") {
    if (current.store.role !== data.role)
      return new NextResponse(null, { status: 403 });
    if (data.role === "owner") {
      forgetOwner(current.id);
    } else {
      current.store.platform.playerBookings = demoBookings(
        current.store.scheduleDay,
      );
    }
  }
  const { id, store } =
    data.action === "delete" && data.role === "owner"
      ? ownerSession()
      : current;
  if (data.action !== "login") store.platform.current = undefined;
  store.role = data.action === "login" ? data.role : "signed-out";
  response.cookies.set(sessionKey, renewSession(id, store), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
  return response;
}
