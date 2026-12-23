import type { Report, Row, View } from "@/types/admin";
import { type Data, sum, volume } from "./platform";

export const statuses = [
  "Pending",
  "Approved",
  "Completed",
  "Cancelled",
  "Rejected",
];

const payments = ["Paid", "Processing", "Failed", "Refund pending", "Refunded"];
const unique = (items: string[]) => [...new Set(items)].sort();

export function report(
  data: Data,
  view: View,
  p: URLSearchParams,
  ownerPayments = false,
): Report {
  const { accounts, courts, bookings, payments: transactions, current } = data;
  const sort = p.get("sort");
  const q = p.get("q")?.trim().toLowerCase().replace(/^#/, "") || "";

  const search = (...parts: string[]) =>
    parts.join(" ").toLowerCase().includes(q);

  const match = (key: string, s: string) => !p.get(key) || p.get(key) === s;

  const range = (s: string) =>
    s >= (p.get("from") || "") && s <= (p.get("to") || "9999-12-31");

  let items: Row[], metrics: Report["metrics"], options: Report["options"];

  if (view === "users") {
    const blocked = accounts.filter((u) => u.block).length;
    metrics = {
      "Total users": accounts.length,
      "Active users": accounts.length - blocked,
      "Blocked users": blocked,
      "Turf owners": accounts.filter((u) => u.role === "Turf Owner").length,
    };
    options = {
      role: ["Player", "Turf Owner", "Admin"],
      status: ["Active", "Blocked"],
      sort: ["Newest first", "Oldest first"],
    };
    items = accounts.filter(
      (u) =>
        match("role", u.role) &&
        match("status", u.block ? "Blocked" : "Active") &&
        (search(u.name, u.email, u.phone) ||
          search(u.phone.replace(/\s/g, ""))),
    );

    if (sort === "Oldest first") items.reverse();
  } else if (view === "turfs") {
    const count = (s: string) => courts.filter((t) => t.status === s).length;
    metrics = {
      "Total turfs": courts.length,
      "Active turfs": count("Active"),
      "Inactive turfs": count("Inactive"),
      "Suspended turfs": count("Suspended"),
    };
    options = {
      sport: unique(courts.map((t) => t.sport)),
      location: unique(courts.flatMap((t) => [t.city, t.area])),
      status: ["Active", "Inactive", "Suspended", "Draft"],
      sort: ["Requests first", "Lowest price", "Highest price"],
    };
    items = courts
      .filter(
        (t) =>
          match("sport", t.sport) &&
          (match("location", t.city) || match("location", t.area)) &&
          match("status", t.status) &&
          search(t.name, t.owner.name),
      )
      .sort((a, b) =>
        sort === "Lowest price"
          ? a.price - b.price
          : sort === "Highest price"
            ? b.price - a.price
            : 0,
      );
  } else if (view === "bookings") {
    metrics = {
      "Total bookings": bookings.length,
      ...Object.fromEntries(
        statuses.map((s) => [s, bookings.filter((b) => b.status === s).length]),
      ),
    };
    options = {
      status: statuses,
      payment: ["Unpaid", ...payments],
      sport: unique(bookings.map((b) => b.sport)),
    };
    items = bookings.filter(
      (b) =>
        match("turf", b.turfId) &&
        match("status", b.status) &&
        match("payment", b.payment) &&
        match("sport", b.sport) &&
        range(b.date) &&
        search(b.id, b.venue, b.player.name),
    );
  } else {
    const by = (s: string) => transactions.filter((b) => b.payment === s);

    const gross = volume(transactions),
      refunded = sum(by("Refunded"));
    metrics = ownerPayments
      ? {
          "Total earnings": gross,
          "Successful payments": by("Paid").length,
          "Pending payments": by("Unpaid").length + by("Processing").length,
          "Total refunded": refunded,
          "Pending refunds": by("Refund pending").length,
          "Net earnings": gross - refunded,
        }
      : {
          "Total payment volume": gross,
          "Successful payments": by("Paid").length,
          "Failed payments": by("Failed").length,
          "Total refunded": refunded,
          "Pending refunds": by("Refund pending").length,
          "Net payment volume": gross - refunded,
        };
    options = {
      ...(ownerPayments
        ? {
            payment: ["Unpaid", ...payments],
            turf: unique(transactions.map((b) => b.venue)),
            method: ["Stripe", "Cash", "Offline"],
          }
        : {
            payment: payments,
            owner: unique(transactions.map((b) => b.owner.name)),
          }),
      sort: ["Latest first", "Highest amount", "Lowest amount"],
    };
    items = transactions
      .filter(
        (b) =>
          (ownerPayments
            ? match("turf", b.venue) &&
              match("method", b.intent ? "Stripe" : b.method)
            : match("owner", b.owner.name)) &&
          match("payment", b.payment) &&
          range(b.paidOn || b.created.slice(0, 10)) &&
          search(b.transaction, b.id, b.player.name, b.venue),
      )
      .sort((a, b) =>
        sort === "Lowest amount"
          ? a.amount - b.amount
          : sort === "Highest amount"
            ? b.amount - a.amount
            : 0,
      );
  }

  const total = items.length,
    pages = Math.max(1, Math.ceil(total / 8)),
    page = Math.min(pages, Math.max(1, Math.floor(Number(p.get("page"))) || 1));

  return {
    metrics,
    options,
    current,
    total,
    page,
    pages,
    items:
      view === "payments" && p.get("export") === "csv"
        ? items
        : items.slice((page - 1) * 8, page * 8),
  };
}
