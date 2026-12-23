import { NextRequest, NextResponse } from "next/server";
import { findSession, sessionKey } from "@/lib/owner/session";
import { demoBookings } from "@/dummy-data/player/bookings";
import { getDhakaDateTime, isDate } from "@/lib/date-time";
import { canCancel, canPay, hasReceipt, startTime } from "@/lib/player";
import type { PlayerResponse } from "@/types/player";
import { receipt } from "./receipt";

const options = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/api/player",
};

function records(request: NextRequest) {
  const today = getDhakaDateTime().slice(0, 10);
  const anchor = request.cookies.get("demo-start")?.value;
  const start = isDate(anchor) ? anchor : today;
  const bookings = demoBookings(start);
  for (const b of bookings) {
    if (b.status !== "Pending") continue;
    const [state, paidOn] =
      request.cookies.get("demo-" + b.id)?.value.split(".") ?? [];
    if ((state === "paid" || state === "refund") && isDate(paidOn)) {
      b.payment = "Paid";
      b.paymentDate = paidOn;
    }
    if (state === "cancel" || state === "refund") {
      b.status = "Cancelled";
      b.reason = "Cancelled by player";
      if (b.payment === "Paid") b.payment = "Refund pending";
    }
  }
  return { bookings, start, today };
}
function playerAccess(request: NextRequest) {
  const role = findSession(request.cookies.get(sessionKey)?.value)?.role;
  return !role || role === "player";
}
export async function GET(request: NextRequest) {
  if (!playerAccess(request)) return new NextResponse(null, { status: 403 });
  const params = request.nextUrl.searchParams;
  const { bookings, start } = records(request);
  const download = params.get("receipt");
  if (download) {
    const b = bookings.find(
      (b) => b.transactionId === download && hasReceipt(b),
    );
    return b
      ? receipt(b)
      : new Response("Receipt unavailable", { status: 404 });
  }
  const now = Date.now();
  const upcoming = bookings
    .filter((b) => b.status === "Approved" && startTime(b) > now)
    .sort((a, b) => startTime(a) - startTime(b));
  const completed = bookings
    .filter((b) => b.status === "Completed")
    .sort((a, b) => startTime(b) - startTime(a));
  const paid = bookings.filter(hasReceipt);
  const summary = {
    total: bookings.length,
    upcoming: upcoming.length,
    completed: completed.length,
    next: upcoming[0],
    lastPlayed: completed[0],
    successful: paid.length,
    spent: paid.reduce(
      (sum, b) => sum + (b.payment === "Refunded" ? 0 : b.amount),
      0,
    ),
    refunded: paid.reduce(
      (sum, b) => sum + (b.payment === "Refunded" ? b.amount : 0),
      0,
    ),
  };
  const view = params.get("view");
  const payments = view === "payments";
  const q = params.get("q")?.trim().toLowerCase().replace(/^#/, "") || "";
  const from = params.get("from"),
    to = params.get("to"),
    status = params.get("status");
  const date = (b: (typeof bookings)[number]) =>
    payments ? b.paymentDate : b.date;
  const filtered = bookings.filter((b) => {
    if (payments && b.payment === "Unpaid") return false;
    if (
      status &&
      status !== "All" &&
      (status === "Upcoming"
        ? !upcoming.includes(b)
        : status !== (payments ? b.payment : b.status))
    )
      return false;
    if ((from && date(b) < from) || (to && date(b) > to)) return false;
    return (payments ? b.transactionId : b.id + " " + b.venue)
      .toLowerCase()
      .includes(q);
  });
  // The overview uses creation order. Lists sort by game or transaction date.
  if (view !== "overview") {
    const factor = params.get("sort") === "oldest" ? 1 : -1;
    filtered.sort(
      (a, b) =>
        factor *
        (date(a).localeCompare(date(b)) ||
          (payments
            ? a.transactionId.localeCompare(b.transactionId)
            : a.start.localeCompare(b.start))),
    );
  }
  const limit = view === "overview" ? 5 : 8;
  const pages = Math.max(1, Math.ceil(filtered.length / limit));
  const page = Math.max(
    1,
    Math.min(pages, Math.floor(Number(params.get("page"))) || 1),
  );
  const result: PlayerResponse = {
    summary,
    items: filtered.slice((page - 1) * limit, page * limit),
    total: filtered.length,
    page,
    pages,
    limit,
  };
  const response = NextResponse.json(result, {
    headers: { "Cache-Control": "private, no-store" },
  });
  if (!request.cookies.has("demo-start"))
    response.cookies.set("demo-start", start, options);
  return response;
}

export async function POST(request: NextRequest) {
  if (!playerAccess(request)) return new NextResponse(null, { status: 403 });
  const body = await request.json().catch(() => null);
  const { bookings, today } = records(request);
  const b = bookings.find((item) => item.id === body?.id);
  if (!b || !canCancel(b))
    return NextResponse.json(
      { error: "Booking is no longer eligible." },
      { status: 409 },
    );
  const { action } = body;
  if (action !== "cancel" && !(action === "pay" && canPay(b)))
    return NextResponse.json({ error: "Action unavailable." }, { status: 400 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(
    "demo-" + b.id,
    action === "pay"
      ? "paid." + today
      : b.payment === "Paid"
        ? "refund." + b.paymentDate
        : "cancel",
    options,
  );
  return response;
}
