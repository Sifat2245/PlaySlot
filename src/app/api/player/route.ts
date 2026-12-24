import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { demoBookings } from "@/dummy-data/player/bookings";

import { getDhakaDateTime } from "@/lib/date-time";
import { canCancel, canPay, hasReceipt, startTime } from "@/lib/player";
import type { PlayerResponse } from "@/types/player";
import { receipt } from "@/lib/receipt";

const demos = new Map<string, ReturnType<typeof demoBookings>>();

async function playerStore() {
  const user = await getSessionUser();
  if (user?.role !== "PLAYER") return;

  if (!demos.has(user.id)) {
    const oldest = demos.keys().next().value;
    if (demos.size >= 32 && oldest) demos.delete(oldest);
    demos.set(user.id, demoBookings(getDhakaDateTime().slice(0, 10)));
  }
  return demos.get(user.id);
}

export async function GET(request: NextRequest) {
  const bookings = await playerStore();

  if (!bookings) return new NextResponse(null, { status: 403 });

  const params = request.nextUrl.searchParams;

  const download = params.get("receipt");

  if (download) {
    const b = bookings.find(
      (b) => b.transactionId === download && hasReceipt(b),
    );

    return b
      ? receipt(b, true)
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

  return response;
}

export async function POST(request: NextRequest) {
  const bookings = await playerStore();

  if (!bookings) return new NextResponse(null, { status: 403 });

  const body = await request.json().catch(() => null);
  const today = getDhakaDateTime().slice(0, 10);
  const b = bookings.find((item) => item.id === body?.id);

  if (!b || !canCancel(b))
    return NextResponse.json(
      { error: "Booking is no longer eligible." },
      { status: 409 },
    );

  const { action } = body;

  if (action !== "cancel" && !(action === "pay" && canPay(b)))
    return NextResponse.json({ error: "Action unavailable." }, { status: 400 });

  b.updated = getDhakaDateTime().replace(" ", "T");

  if (action === "pay") {
    b.payment = "Paid";
    b.paymentDate = today;
  } else {
    b.status = "Cancelled";
    b.reason = "Cancelled by player";

    if (b.payment === "Paid") b.payment = "Refund pending";
  }

  return NextResponse.json({ ok: true });
}
