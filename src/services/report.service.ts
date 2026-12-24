import type { Analytics, Filters, Report } from "@/types/admin";

// Booking and payment reports still use the Next.js demo routes.
async function fetchReport(
  scope: "admin" | "owner",
  params: Filters,
  signal: AbortSignal,
) {
  const response = await fetch(`/api/${scope}?${new URLSearchParams(params)}`, {
    signal,
    cache: "no-store",
  });

  if (response.status === 403) window.location.replace("/login");
  if (!response.ok) throw Error("Could not load the report.");

  return response.json();
}

export function getActivityOverview(
  signal: AbortSignal,
): Promise<Omit<Analytics, "users" | "turfs">> {
  return fetchReport("admin", { view: "overview" }, signal);
}

export function getBookings(
  filters: Filters,
  signal: AbortSignal,
): Promise<Report> {
  return fetchReport("admin", { ...filters, view: "bookings" }, signal);
}

export function getPayments(
  scope: "admin" | "owner",
  filters: Filters,
  signal: AbortSignal,
): Promise<Report> {
  return fetchReport(scope, { ...filters, view: "payments" }, signal);
}
