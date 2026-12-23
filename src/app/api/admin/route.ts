import type { NextRequest } from "next/server";
import { privateJson } from "@/lib/private-json";
import { dashboardStore, localNow } from "@/lib/owner/session";
import { platformData, captured } from "@/lib/admin/platform";
import { analytics } from "@/lib/admin/analytics";
import { report } from "@/lib/admin/report";
import { manageUser } from "@/lib/admin/manage";
import { exportPayments } from "@/lib/admin/export";
import { receipt } from "../player/receipt";

export async function GET(req: NextRequest) {
  const store = await dashboardStore();

  if (store?.role !== "admin")
    return privateJson({ error: "Admin access required." }, 403);

  const now = localNow(),
    data = platformData(store, now);

  const p = req.nextUrl.searchParams,
    view = p.get("view");

  if (p.has("receipt")) {
    const b = data.payments.find(
      (b) => b.transaction === p.get("receipt") && captured(b),
    );

    if (!b) return privateJson({ error: "Receipt unavailable." }, 404);

    return receipt({
      ...b,
      transactionId: b.transaction,
      paymentDate: b.paidOn,
    });
  }

  if (view === "overview")
    return privateJson(analytics(data, now.slice(0, 10)));

  if (
    view === "users" ||
    view === "turfs" ||
    view === "bookings" ||
    view === "payments"
  ) {
    const result = report(data, view, p);

    if (view === "payments" && p.get("export") === "csv")
      return exportPayments(
        result.items.filter((item) => "transaction" in item),
      );

    return privateJson(result);
  }

  return privateJson({ error: "Unknown view." }, 400);
}

export async function POST(req: NextRequest) {
  const store = await dashboardStore();

  if (store?.role !== "admin")
    return privateJson({ error: "Admin access required." }, 403);

  const body = await req.json().catch(() => null);

  if (!body) return privateJson({ error: "Invalid request." }, 400);

  try {
    return privateJson(manageUser(store, body, localNow()));
  } catch (e) {
    return privateJson(
      { error: e instanceof Error ? e.message : "Unable to update user." },
      409,
    );
  }
}
