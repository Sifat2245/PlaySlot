"use client";

import { useState } from "react";
import Pagination from "@/components/pagination";
import { venueStatus } from "@/lib/owner/status";
import { sports } from "@/lib/owner/options";
import { useOwner } from "../../components/owner-provider";
import { Heading, NewTurf } from "../../components/shared";
import TurfCard from "./turf-card";

const defaults = { q: "", status: "", sport: "", sort: "Newest" };

export default function TurfList() {
  const { turfs } = useOwner();
  const [filters, set] = useState(defaults);
  const [page, go] = useState(1);

  function change(part: Partial<typeof defaults>) {
    set({ ...filters, ...part });
    go(1);
  }

  const items = turfs.filter(
    (t) =>
      t.name.toLowerCase().includes(filters.q.trim().toLowerCase()) &&
      (!filters.status || venueStatus(t) === filters.status) &&
      (!filters.sport || t.sport === filters.sport),
  );

  if (filters.sort === "Oldest") items.reverse();

  if (filters.sort.startsWith("Price"))
    items.sort((a, b) =>
      filters.sort === "Price low to high"
        ? a.price - b.price
        : b.price - a.price,
    );

  const pages = Math.ceil(items.length / 6);
  const current = Math.min(page, pages);

  return (
    <>
      <Heading
        title="My turfs"
        subtitle="Manage your courts, pricing and availability."
      >
        <NewTurf />
      </Heading>
      <div className="dash-box dash-form owner-toolbar">
        <label>
          Search
          <input
            type="search"
            placeholder="Search by turf name"
            value={filters.q}
            onChange={(e) => change({ q: e.target.value })}
          />
        </label>
        <label>
          Sport
          <select
            value={filters.sport}
            onChange={(e) => change({ sport: e.target.value })}
          >
            <option value="">All sports</option>
            {sports.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select
            value={filters.status}
            onChange={(e) => change({ status: e.target.value })}
          >
            <option value="">All statuses</option>
            <option>Active</option>
            <option>Pending approval</option>
            <option>Deactivation requested</option>
            <option>Inactive</option>
            <option>Suspended</option>
          </select>
        </label>
        <label>
          Sort by
          <select
            value={filters.sort}
            onChange={(e) => change({ sort: e.target.value })}
          >
            {["Newest", "Oldest", "Price low to high", "Price high to low"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
        </label>
        <button
          className="dash-button secondary"
          onClick={() => change(defaults)}
        >
          Reset
        </button>
      </div>
      <div className="owner-grid">
        {items.slice((current - 1) * 6, current * 6).map((t) => (
          <TurfCard key={t.id} turf={t} />
        ))}
      </div>
      {!items.length && (
        <p className="dash-box dash-empty">
          {turfs.length
            ? "No matching turfs."
            : "Add your first turf to submit it for admin approval."}
        </p>
      )}
      <Pagination
        page={current}
        totalPages={pages}
        label="My turf pages"
        onPageChange={(p) => {
          go(p);
          window.scrollTo(0, 0);
        }}
      />
    </>
  );
}
