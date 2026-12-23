import type { OwnerStore } from "@/types/owner";
import { captured, platformData } from "@/lib/admin/platform";
import { report } from "@/lib/admin/report";
import { exportPayments } from "@/lib/admin/export";
import { receipt } from "../player/receipt";

export function ownerPayments(
  store: OwnerStore,
  now: string,
  params: URLSearchParams,
) {
  const data = platformData(store, now);
  const payments = data.payments.filter((b) => b.owner.id === data.current);

  if (params.has("receipt")) {
    const payment = payments.find(
      (b) => b.transaction === params.get("receipt") && captured(b),
    );

    if (!payment)
      return Response.json({ error: "Receipt unavailable." }, { status: 404 });

    return receipt({
      ...payment,
      transactionId: payment.transaction,
      paymentDate: payment.paidOn,
    });
  }

  // Outstanding bookings have no payment date or gateway reference yet.
  const outstanding = data.bookings
    .filter(
      (b) =>
        b.owner.id === data.current &&
        b.payment === "Unpaid" &&
        b.status !== "Rejected" &&
        b.status !== "Cancelled",
    )
    .map((b) => ({ ...b, transaction: "", paidOn: "", method: "" }));

  const rows = [...payments, ...outstanding].sort((a, b) =>
    (b.paidOn || b.created.slice(0, 10)).localeCompare(
      a.paidOn || a.created.slice(0, 10),
    ),
  );

  const result = report({ ...data, payments: rows }, "payments", params, true);

  if (params.get("export") === "csv")
    return exportPayments(result.items.filter((item) => "transaction" in item));

  return Response.json(result, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
