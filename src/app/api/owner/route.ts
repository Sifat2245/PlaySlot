import type { NextRequest } from "next/server";
import { privateJson } from "@/lib/private-json";
import { isDate } from "@/lib/date-time";
import { parseCommand } from "@/lib/owner/command";
import { dashboardStore, localNow } from "@/lib/owner/session";
import { bookingList, overview } from "@/lib/owner/reports";
import { manage } from "@/lib/owner/manage";
import { rollBookingWindow } from "@/lib/owner/generate";
import { ownerPayments } from "./payments";
import { calendar } from "@/lib/owner/slots";

export async function GET(req: NextRequest) {
  const store = await dashboardStore();

  if (store?.role !== "owner")
    return privateJson({ error: "Sign in as the turf owner." }, 403);

  const now = localNow();
  const params = req.nextUrl.searchParams;
  const view = params.get("view");

  if (view === "payments") return ownerPayments(store, now, params);

  rollBookingWindow(store, now);
  let response;

  if (view === "bookings") response = privateJson(bookingList(store, params));
  else if (view === "slots") {
    const turf = store.turfs.find(
      (t) => t.id === params.get("id") && !t.deleted,
    );

    const date = params.get("date");

    if (!turf || !isDate(date))
      return privateJson({ error: "Check the turf and date." }, 400);

    response = privateJson(calendar(store, turf, date, 7));
  } else response = privateJson(overview(store, now));

  return response;
}

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return privateJson({ error: "JSON required." }, 415);

  let command;

  try {
    command = parseCommand(await req.json().catch(() => null));
  } catch (error) {
    return privateJson(
      { error: error instanceof Error ? error.message : "Invalid request." },
      400,
    );
  }

  const store = await dashboardStore();

  if (store?.role !== "owner")
    return privateJson({ error: "Sign in as the turf owner." }, 403);

  try {
    const now = localNow();
    rollBookingWindow(store, now);
    const message = manage(store, command, now);

    return privateJson({ message });
  } catch (error) {
    return privateJson(
      { error: error instanceof Error ? error.message : "Action unavailable." },
      409,
    );
  }
}
