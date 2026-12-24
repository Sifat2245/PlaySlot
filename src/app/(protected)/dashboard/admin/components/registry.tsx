"use client";

import { RowsSkeleton } from "../../components/skeletons";
import { useState } from "react";
import { RotateCcw, Download } from "lucide-react";
import type { View, Report, Filters, Row, UserUpdate } from "@/types/admin";
import Pagination from "@/components/pagination";
import { LoadError } from "../../components/common";
import type { UseQueryResult } from "@tanstack/react-query";
import Metrics from "./metrics";
import Records from "./records";
import UserDetails from "../users/user-details";
import TurfDetails from "../turfs/turf-details";
import ActivityDetails from "./activity-details";

const copy = {
  users: [
    "Manage users",
    "Review accounts, roles and access.",
    "Name, email or phone",
  ],
  turfs: [
    "Manage turfs",
    "Review listings, requests and suspensions.",
    "Turf or owner",
  ],
  bookings: [
    "All bookings",
    "Monitor games across all venues.",
    "Booking ID, player or turf",
  ],
  payments: [
    "Payments & transactions",
    "Payment volume includes captured payments before refunds.",
    "Transaction or booking ID",
  ],
};

type Props = {
  filters: Filters;
  set: (filters: Filters) => void;
  report: UseQueryResult<Report>;
} & ({ view: View; scope?: "admin" } | { view: "payments"; scope: "owner" });

export default function Registry({
  view,
  scope = "admin",
  filters,
  set,
  report,
}: Props) {
  const [selected, open] = useState<{
    row: Row;
    action?: UserUpdate["action"];
  }>();
  const close = () => open(undefined);
  const { data, refetch } = report;

  const [title, description, placeholder] =
    scope === "owner"
      ? [
          "Payments",
          "Track payments across your turfs. Net earnings exclude confirmed refunds.",
          "Transaction or booking ID",
        ]
      : copy[view];

  const field = (key: string) => ({
    value: filters[key] || "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      set({ ...filters, page: "1", [key]: e.target.value }),
  });

  const dates = view === "bookings" || view === "payments";
  const row = selected?.row;

  return (
    <>
      <div className="dash-heading admin-inline">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {view === "payments" && (
          <a
            className="dash-button secondary"
            download
            href={
              "/backend/api/v1/" +
              scope +
              "/payments?" +
              new URLSearchParams({ ...filters, export: "csv" })
            }
          >
            <Download size={16} />
            Export CSV
          </a>
        )}
      </div>
      {data && <Metrics metrics={data.metrics} />}
      <section className="dash-box admin-list">
        <div className="admin-filters dash-form">
          <label>
            Search
            <input type="search" placeholder={placeholder} {...field("q")} />
          </label>
          {Object.entries(data?.options ?? {}).map(([key, values]) => (
            <label key={key}>
              {key === "sort" ? "Sort by" : key[0].toUpperCase() + key.slice(1)}
              <select {...field(key)}>
                {key !== "sort" && <option value="">All</option>}
                {values.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ))}
          {dates && (
            <>
              <label>
                From
                <input type="date" max={filters.to} {...field("from")} />
              </label>
              <label>
                To
                <input type="date" min={filters.from} {...field("to")} />
              </label>
            </>
          )}
          <button className="dash-button secondary" onClick={() => set({})}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
        {view === "bookings" && filters.turf && (
          <p className="admin-context">
            Bookings for{" "}
            {data?.items[0] && "venue" in data.items[0]
              ? data.items[0].venue
              : "the selected turf"}
            . Reset to see all turfs.
          </p>
        )}
        {report.isPending || report.isPlaceholderData ? (
          <RowsSkeleton />
        ) : !data ? (
          <LoadError retry={refetch} />
        ) : data.total ? (
          <>
            <Records
              view={view}
              scope={scope}
              rows={data.items}
              current={data.current}
              open={(row, action) => open({ row, action })}
            />
            <div className="dash-pages">
              <span>
                {(data.page - 1) * 8 + 1}–{Math.min(data.page * 8, data.total)}{" "}
                of {data.total} {view}
              </span>
              <Pagination
                page={data.page}
                totalPages={data.pages}
                onPageChange={(n) => set({ ...filters, page: String(n) })}
              />
            </div>
          </>
        ) : (
          <p className="dash-empty">
            No matching {view}. Try changing the filters.
          </p>
        )}
      </section>
      {row &&
        ("stats" in row ? (
          <UserDetails
            user={row}
            self={row.id === data?.current}
            initial={selected.action}
            close={close}
          />
        ) : "image" in row ? (
          <TurfDetails turf={row} close={close} />
        ) : (
          <ActivityDetails
            scope={scope}
            item={row}
            payment={view === "payments" && row.payment !== "Unpaid"}
            close={close}
          />
        ))}
    </>
  );
}
