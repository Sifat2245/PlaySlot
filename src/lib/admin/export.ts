import type { Activity } from "@/types/admin";

function quote(field: string) {
  const safe = /^\s*[=+@-]/.test(field) ? "'" + field : field;

  return '"' + safe.replaceAll('"', '""') + '"';
}

export function exportPayments(rows: Activity[]) {
  const lines = [
    [
      "Transaction ID",
      "Booking ID",
      "Player",
      "Turf",
      "Owner",
      "Amount (BDT)",
      "Method",
      "Status",
      "Date",
    ],
    ...rows.map((b) => [
      b.transaction,
      b.id,
      b.player.name,
      b.venue,
      b.owner.name,
      String(b.amount),
      b.method,
      b.payment,
      b.paidOn,
    ]),
  ];

  return new Response(
    "\uFEFF" + lines.map((row) => row.map(quote).join(",")).join("\r\n"),
    {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="playslot-payments.csv"',
        "Cache-Control": "private, no-store",
      },
    },
  );
}
