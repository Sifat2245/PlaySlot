"use client";

import { RowsSkeleton, StatsSkeleton } from "../../components/skeletons";
import BookingsSkeleton from "../bookings/components/skeleton";
import PaymentsSkeleton from "../payments/components/skeleton";
import { useState } from "react";
import { Search, X, Eye } from "lucide-react";
import Pagination from "@/components/pagination";
import type { ListFilters, PlayerBooking, BookingAction } from "@/types/player";
import {
  bookingLabel,
  money,
  displayDate,
  slotTime,
  hasReceipt,
} from "@/lib/player";
import { usePlayerBookings } from "@/hooks/api/player/bookings";
import { usePlayerPayments } from "@/hooks/api/player/payments";
import SummaryCards from "../../components/summary-cards";
import { Badge, Venue, Receipt, LoadError } from "../../components/common";
import BookingMenu from "../bookings/components/booking-menu";
import BookingDialog from "../bookings/components/booking-dialog";
import TransactionDialog from "../payments/components/transaction-dialog";

const defaults: ListFilters = {
  q: "",
  status: "",
  from: "",
  to: "",
  sort: "latest",
  page: 1,
};

const tabs = ["All bookings", "Upcoming", "Pending", "Completed", "Cancelled"];

const columns = {
  bookings: [
    "Booking ID",
    "Turf",
    "Sports",
    "Date",
    "Time slot",
    "Amount",
    "Payment",
    "Status",
    "Actions",
  ],
  payments: [
    "Transaction ID",
    "Booking ID",
    "Turf",
    "Payment date",
    "Method",
    "Amount",
    "Status",
    "Actions",
  ],
};

export default function History({ view }: { view: "bookings" | "payments" }) {
  const payments = view === "payments";
  const [filters, set] = useState(defaults);

  const [dialog, select] = useState<{
    booking: PlayerBooking;
    initial?: BookingAction;
  } | null>(null);

  const bookings = usePlayerBookings(filters, !payments);
  const transactions = usePlayerPayments(filters, payments);
  const { data, isError, refetch } = payments ? transactions : bookings;

  if (!data && !isError && filters === defaults)
    return payments ? <PaymentsSkeleton /> : <BookingsSkeleton />;

  const statuses = payments
    ? ["Paid", "Refund pending", "Refunded"]
    : ["Upcoming", "Approved", "Pending", "Completed", "Cancelled"];

  const search = payments
    ? "Search by transaction ID"
    : "Search by turf or booking ID";

  function filter(changes: Partial<ListFilters>) {
    set((prev) => ({ ...prev, ...changes, page: 1 }));
  }

  const invalid = filters.from && filters.to && filters.from > filters.to;

  return (
    <>
      <div className="dash-heading">
        <h1>{payments ? "Payment history" : "My bookings"}</h1>
        <p>
          {payments
            ? "Review charges, receipts and refunds."
            : "Manage your games and payment holds."}
        </p>
      </div>
      {payments && !data && !isError && <StatsSkeleton count={3} />}
      {payments && data?.summary && (
        <SummaryCards summary={data.summary} payments />
      )}
      <section className="dash-box history">
        {!payments && (
          <div role="group" aria-label="Booking tabs" className="history-tabs">
            {tabs.map((label, i) => (
              <button
                key={label}
                aria-pressed={
                  i === 0 ? !filters.status : filters.status === label
                }
                onClick={() => filter({ status: i === 0 ? "" : label })}
              >
                {bookingLabel(label)}
              </button>
            ))}
          </div>
        )}
        <div className="history-filters">
          <label className="history-search">
            Search
            <div>
              <Search size={16} />
              <input
                type="search"
                placeholder={search}
                value={filters.q}
                onChange={(e) => filter({ q: e.target.value })}
              />
            </div>
          </label>
          <label>
            Status
            <select
              value={filters.status}
              onChange={(e) => filter({ status: e.target.value })}
            >
              <option value="">All statuses</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {bookingLabel(s)}
                </option>
              ))}
            </select>
          </label>
          <label>
            From
            <input
              type="date"
              value={filters.from}
              max={filters.to}
              onChange={(e) => filter({ from: e.target.value })}
            />
          </label>
          <label>
            To
            <input
              type="date"
              min={filters.from}
              value={filters.to}
              onChange={(e) => filter({ to: e.target.value })}
            />
          </label>
          <label>
            Sort by
            <select
              value={filters.sort}
              onChange={(e) =>
                filter({
                  sort: e.target.value === "latest" ? "latest" : "oldest",
                })
              }
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>
          <button
            className="dash-icon"
            onClick={() => set(defaults)}
            title="Reset filters"
            aria-label="Reset filters"
          >
            <X size={18} />
          </button>
        </div>
        {invalid ? (
          <p className="dash-empty" role="alert">
            The end date must be on or after the start date.
          </p>
        ) : !data ? (
          isError ? (
            <LoadError retry={refetch} />
          ) : (
            <RowsSkeleton columns={payments ? 7 : 8} />
          )
        ) : !data.items.length ? (
          <div className="dash-empty" role="status">
            <p>No matching {view}</p>
            <button
              className="dash-button secondary"
              onClick={() => set(defaults)}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <table className="dash-table records">
              <thead>
                <tr>
                  {columns[view].map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.items.map((b) => {
                  const open = (initial?: BookingAction) =>
                    select({ booking: b, initial });

                  return (
                    <tr key={b.id}>
                      <td className="record-key">
                        <button className="record-id" onClick={() => open()}>
                          {payments ? b.transactionId : "#" + b.id}
                        </button>
                      </td>
                      {payments && <td data-label="Booking ID">#{b.id}</td>}
                      <td className="record-venue">
                        <Venue b={b} />
                      </td>
                      {!payments && <td data-label="Sports">{b.sport}</td>}
                      <td data-label={payments ? "Payment date" : "Date"}>
                        {displayDate(payments ? b.paymentDate : b.date)}
                      </td>
                      <td data-label={payments ? "Method" : "Time slot"}>
                        {payments ? b.method : slotTime(b.start, b.duration)}
                      </td>
                      <td data-label="Amount">{money(b.amount)}</td>
                      <td data-label="Payment">
                        <Badge value={b.payment} />
                      </td>
                      {!payments && (
                        <td data-label="Booking">
                          <Badge value={b.status} />
                        </td>
                      )}
                      <td className="record-actions">
                        <div>
                          {payments ? (
                            <>
                              <button
                                className="dash-icon"
                                aria-label={"View " + b.transactionId}
                                onClick={() => open()}
                              >
                                <Eye size={17} />
                              </button>
                              {hasReceipt(b) && <Receipt b={b} compact />}
                            </>
                          ) : (
                            <BookingMenu booking={b} open={open} />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="dash-pages">
              <span role="status">
                Showing {(data.page - 1) * data.limit + 1}–
                {Math.min(data.page * data.limit, data.total)} of {data.total}
              </span>
              <Pagination
                label={view + " pagination"}
                page={data.page}
                totalPages={data.pages}
                onPageChange={(page) => {
                  set({ ...filters, page });
                  window.scrollTo(0, 0);
                }}
              />
            </div>
          </>
        )}
      </section>
      {dialog &&
        (payments ? (
          <TransactionDialog
            booking={dialog.booking}
            close={() => select(null)}
          />
        ) : (
          <BookingDialog {...dialog} close={() => select(null)} />
        ))}
    </>
  );
}
