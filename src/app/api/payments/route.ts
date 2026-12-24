import type { PlayerBooking } from "@/types/player";
import type { NextRequest } from "next/server";
import axiosSecure from "@/hooks/axiosSecure";
import type { Report } from "@/types/admin";
import { exportPayments } from "@/lib/admin/export";
import { receipt } from "@/lib/receipt";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const scope = params.get("scope");
  const transaction = params.get("receipt");
  const token = request.cookies.get("playslot_session")?.value;

  if (!token) return new Response(null, { status: 401 });
  const headers = { Cookie: "playslot_session=" + encodeURIComponent(token) };

  if (scope === "player" && transaction) {
    const payment = await axiosSecure
      .get<{ data: PlayerBooking }>(
        "/player/payments/" + encodeURIComponent(transaction) + "/receipt",
        { headers, validateStatus: () => true },
      )
      .catch(() => null);
    if (payment?.status !== 200)
      return new Response(null, { status: payment?.status ?? 502 });
    return receipt(payment.data.data);
  }

  if (
    (scope !== "owner" && scope !== "admin") ||
    (!transaction && params.get("export") !== "csv")
  )
    return new Response(null, { status: 400 });

  const response = await axiosSecure
    .get<{ data: Report }>("/" + scope + "/payments", {
      headers,
      params: transaction
        ? { q: transaction, export: "csv" }
        : Object.fromEntries(params),
      validateStatus: () => true,
    })
    .catch(() => null);

  if (response?.status !== 200)
    return new Response(null, { status: response?.status ?? 502 });

  const rows = response.data.data.items.filter((item) => "transaction" in item);
  if (!transaction) return exportPayments(rows);

  const payment = rows.find(
    (row) =>
      row.transaction === transaction &&
      ["Paid", "Refund pending", "Refunded"].includes(row.payment),
  );
  if (!payment) return new Response("Receipt unavailable", { status: 404 });

  return receipt({
    ...payment,
    transactionId: payment.transaction,
    paymentDate: payment.paidOn,
  });
}
