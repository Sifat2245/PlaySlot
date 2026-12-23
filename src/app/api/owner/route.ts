import { NextRequest, NextResponse } from "next/server";
import { isDate } from "@/lib/date-time";
import { parseCommand } from "@/lib/owner/command";
import {
  findSession,
  localNow,
  ownerSession,
  sessionKey,
} from "@/lib/owner/session";
import { bookingList, overview } from "@/lib/owner/reports";
import { manage } from "@/lib/owner/manage";
import { rollBookingWindow } from "@/lib/owner/generate";
import { calendar } from "@/lib/owner/slots";

function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}
export function GET(req: NextRequest) {
  const cookie = req.cookies.get(sessionKey)?.value;
  const { id, store } = ownerSession(cookie);
  if (store.role && store.role !== "owner")
    return json({ error: "Sign in as the turf owner." }, 403);
  const now = localNow();
  rollBookingWindow(store, now);
  const params = req.nextUrl.searchParams;
  const view = params.get("view");
  let response;
  if (view === "bookings") response = json(bookingList(store, params));
  else if (view === "slots") {
    const turf = store.turfs.find(
      (t) => t.id === params.get("id") && !t.deleted,
    );
    const date = params.get("date");
    if (!turf || !isDate(date))
      return json({ error: "Check the turf and date." }, 400);
    response = json(calendar(store, turf, date, 7));
  } else response = json(overview(store, now));
  if (id !== cookie)
    response.cookies.set(sessionKey, id, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
    });
  return response;
}
export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return json({ error: "JSON required." }, 415);
  let command;
  try {
    command = parseCommand(await req.json().catch(() => null));
  } catch (error) {
    return json(
      { error: error instanceof Error ? error.message : "Invalid request." },
      400,
    );
  }
  const store = findSession(req.cookies.get(sessionKey)?.value);
  if (!store)
    return json({ error: "Demo session expired. Reload the dashboard." }, 409);
  if (store.role && store.role !== "owner")
    return json({ error: "Sign in as the turf owner." }, 403);
  try {
    const now = localNow();
    rollBookingWindow(store, now);
    const message = manage(store, command, now);
    return json({ message });
  } catch (error) {
    return json(
      { error: error instanceof Error ? error.message : "Action unavailable." },
      409,
    );
  }
}
