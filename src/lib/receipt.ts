import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { displayDate, slotTime } from "@/lib/player";
import type { PlayerBooking } from "@/types/player";

export async function receipt(
  b: Pick<
    PlayerBooking,
    | "transactionId"
    | "id"
    | "venue"
    | "date"
    | "start"
    | "duration"
    | "paymentDate"
    | "method"
    | "payment"
    | "amount"
  >,
  demo = false,
) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([510, 610]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0, 0.08, 0.16);
  page.drawRectangle({ x: 0, y: 510, width: 510, height: 100, color: navy });
  page.drawText("PlaySlot", {
    x: 36,
    y: 552,
    font: bold,
    size: 26,
    color: rgb(0.65, 0.86, 0.02),
  });
  page.drawText("Payment receipt", {
    x: 314,
    y: 552,
    font: bold,
    size: 18,
    color: rgb(1, 1, 1),
  });

  const rows = [
    ["Transaction", b.transactionId],
    ["Booking", "#" + b.id],
    ["Venue", b.venue],
    ["Game date", displayDate(b.date)],
    ["Time (Dhaka)", slotTime(b.start, b.duration)],
    ["Payment date", displayDate(b.paymentDate)],
    ["Method", b.method],
    ["Payment status", b.payment],
    ["Amount", "BDT " + b.amount.toLocaleString("en-US")],
  ];

  rows.forEach(([label, value], i) => {
    const y = 464 - i * 42;
    page.drawText(label, { x: 36, y, font, size: 13, color: navy });
    page.drawText(value.replace(/[^ -~]/g, "?").slice(0, 40), {
      x: 212,
      y,
      font: bold,
      size: 13,
      color: navy,
    });
  });
  page.drawText(
    demo
      ? "Demo receipt. No real payment was processed."
      : b.method === "Stripe"
        ? "Payment verified through Stripe."
        : "Offline payment recorded by the turf owner.",
    {
      x: 36,
      y: 42,
      font,
      size: 11,
      color: navy,
    },
  );

  return new Response(new Uint8Array(await pdf.save()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="PlaySlot-${b.transactionId}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
