"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, startTransition, useOptimistic } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Pagination from "@/components/pagination";
import TurfFilters from "./turf-filters";
import TurfCard from "./turf-card";
import type { Turf, TurfListProps } from "@/types/turfs";
import styles from "../turfs.module.css";

function filterTurfs(turfs: Turf[], filters: URLSearchParams) {
  const query = filters.get("q")?.trim().toLowerCase() || "";

  const area = filters.get("area"),
    time = filters.get("time");

  const sizes = filters.get("size")?.split(",");
  const surfaces = filters.get("surface")?.split(",");
  const amenities = filters.get("amenities")?.split(",") || [];

  const results = turfs.filter(
    (t) =>
      (t.name + " " + t.area).toLowerCase().includes(query) &&
      (!area || t.area === area) &&
      (!sizes || sizes.includes(String(t.players))) &&
      (!surfaces || surfaces.includes(t.surface)) &&
      amenities.every((a) => t.amenities.includes(a)) &&
      t.price <= Number(filters.get("max") ?? Infinity) &&
      t.rating >= Number(filters.get("rating") ?? 0) &&
      (!time ||
        t.slots.some(
          (slot) => slot.available && (time === "open" || slot.time === time),
        )),
  );

  switch (filters.get("sort")) {
    case "low":
      return results.sort((a, b) => a.price - b.price);
    case "high":
      return results.sort((a, b) => b.price - a.price);
    case "rating":
      return results.sort((a, b) => b.rating - a.rating);
    default:
      return results;
  }
}

export default function TurfDirectory({ turfs }: TurfListProps) {
  const params = useSearchParams();
  const [query, setQuery] = useOptimistic(params.toString());
  const filters = new URLSearchParams(query);
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const activeFilters = [
    "area",
    "size",
    "surface",
    "max",
    "time",
    "amenities",
    "rating",
  ].flatMap((key) =>
    (filters.get(key)?.split(",") ?? []).map((value) => ({ key, value })),
  );

  const matches = filterTurfs(turfs, filters);
  const perPage = Number(filters.get("limit"));
  const limit = [6, 9, 12].includes(perPage) ? perPage : 6;
  const pages = Math.ceil(matches.length / limit);

  const page = Math.max(
    1,
    Math.min(pages, Math.floor(Number(filters.get("page"))) || 1),
  );

  const offset = (page - 1) * limit;

  function navigate(next: URLSearchParams, push = false) {
    const search = next.toString();

    startTransition(() => {
      setQuery(search);
      const url = location.pathname + (search ? "?" + search : "");

      if (push) window.history.pushState(null, "", url);
      else window.history.replaceState(null, "", url);
    });
  }

  function update(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    next.delete("page");

    if (value) next.set(key, value);
    else next.delete(key);

    navigate(next);
  }

  function changePage(n: number) {
    const next = new URLSearchParams(filters);

    if (n === 1) next.delete("page");
    else next.set("page", String(n));

    navigate(next, true);
    showResults();
  }

  function showResults() {
    setOpen(false);
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }

  function clear() {
    const next = new URLSearchParams();

    for (const key of ["sort", "limit"]) {
      const value = filters.get(key);

      if (value) next.set(key, value);
    }

    navigate(next);
    showResults();
  }

  return (
    <div
      className={`${styles.wrap} ${styles.directory}`}
      ref={top}
      tabIndex={-1}
    >
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={20} />
          <input
            type="search"
            aria-label="Search turfs or areas"
            placeholder="Search turfs or areas"
            value={filters.get("q") || ""}
            onChange={(e) => update("q", e.target.value)}
          />
        </label>
        <button
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="filters"
          onClick={() => setOpen(!open)}
        >
          <SlidersHorizontal size={17} /> Filters
        </button>
        <label className={styles.sort}>
          Sort by
          <select
            value={filters.get("sort") || ""}
            onChange={(e) => update("sort", e.target.value)}
          >
            <option value="">Recommended</option>
            <option value="rating">Highest rated</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className={styles.layout}>
        <aside id="filters" className={open ? styles.open : ""}>
          <TurfFilters
            turfs={turfs}
            filters={filters}
            update={update}
            clear={clear}
          />
          <button className={styles.apply} onClick={showResults}>
            Show {matches.length} results
          </button>
        </aside>
        <section aria-label="Turf results" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
            <p role="status">
              {matches.length
                ? `Showing ${offset + 1}–${Math.min(offset + limit, matches.length)} of ${matches.length} demo turfs`
                : "No turfs found"}
            </p>
            <label>
              Per page{" "}
              <select
                className="font-semibold text-navy py-2"
                value={limit}
                onChange={(e) => update("limit", e.target.value)}
              >
                {[6, 9, 12].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {activeFilters.map(({ key, value }) => {
                const labels: Record<string, string> = {
                  max: "Up to ৳" + value,
                  size: value + "-a-side",
                  time: value === "open" ? "Available" : value,
                  rating: value + " stars & above",
                };

                const label = labels[key] ?? value;

                return (
                  <button
                    key={key + value}
                    type="button"
                    className="flex items-center gap-2 rounded-md bg-navy text-white text-sm px-3 py-2"
                    aria-label={"Remove " + label}
                    onClick={() =>
                      update(
                        key,
                        filters
                          .get(key)!
                          .split(",")
                          .filter((item) => item !== value)
                          .join(","),
                      )
                    }
                  >
                    {label}
                    <X size={14} />
                  </button>
                );
              })}
            </div>
          )}
          {matches.length ? (
            <>
              <div className={styles.grid}>
                {matches.slice(offset, offset + limit).map((turf) => (
                  <TurfCard key={turf.id} turf={turf} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={pages}
                onPageChange={changePage}
                label="Turf pages"
              />
            </>
          ) : (
            <div className="py-24 px-4 text-center">
              <h2 className="font-heading text-3xl font-semibold">
                No matching turfs
              </h2>
              <p className="my-4">Try another area or remove a filter.</p>
              <button className="font-semibold underline" onClick={clear}>
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
