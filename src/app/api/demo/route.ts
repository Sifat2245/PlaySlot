import { NextRequest, NextResponse } from "next/server";
import { sessionKey, ownerSession, forgetOwner } from "@/lib/owner/session";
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
  const response = NextResponse.json({ ok: true });
  if (data.action === "delete") {
    if (current.store.role && current.store.role !== data.role)
      return new NextResponse(null, { status: 403 });
    if (data.role === "owner") {
      forgetOwner(current.id);
    } else {
      const names = [
        "demo-start",
        ...demoBookings("2026-01-01").map((b) => "demo-" + b.id),
      ];
      for (const name of names)
        response.cookies.set(name, "", { path: "/api/player", maxAge: 0 });
    }
  }
  const { id, store } =
    data.action === "delete" && data.role === "owner"
      ? ownerSession()
      : current;
  store.role = data.action === "login" ? data.role : "signed-out";
  response.cookies.set(sessionKey, id, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
  return response;
}
