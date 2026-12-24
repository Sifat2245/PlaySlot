"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, startTransition, useOptimistic } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Pagination from "@/components/pagination";
import ActiveFilters from "./active-filters";
import TurfFilters from "./turf-filters";
import TurfCard from "./turf-card";
import { useTurfDirectory, useTurfFilters } from "@/hooks/api/public/turfs";
import styles from "../turfs.module.css";

const pageSizes = [2, 3, 6, 9, 12];

export default function TurfDirectory() {
  const params = useSearchParams();
  const [query, setQuery] = useOptimistic(params.toString());
  const filters = new URLSearchParams(query);
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const options = useTurfFilters();
  const { results, loading } = useTurfDirectory(query);
  const { data: items = [], meta } = results.data ?? {};
  const total = meta?.total ?? 0;
  const page = meta?.page ?? 1;
  const offset = (page - 1) * (meta?.limit ?? 0);
  const requestedLimit = Number(filters.get("limit"));
  const limit = pageSizes.includes(requestedLimit) ? requestedLimit : 6;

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
            maxLength={160}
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
            <option value="">Newest first</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className={styles.layout}>
        <aside id="filters" className={open ? styles.open : ""}>
          {options.isPending ? (
            <p role="status">Loading filters…</p>
          ) : options.isError ? (
            <button onClick={() => options.refetch()}>
              Couldn’t load filters. Retry
            </button>
          ) : (
            <TurfFilters
              options={options.data}
              filters={filters}
              update={update}
              clear={clear}
            />
          )}
          <button className={styles.apply} onClick={showResults}>
            {loading
              ? "Searching…"
              : results.isError
                ? "Close filters"
                : `Show ${total} results`}
          </button>
        </aside>
        <section aria-label="Turf results" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
            <p role="status">
              {loading
                ? "Searching turfs…"
                : results.isError
                  ? "Search unavailable"
                  : total
                    ? `Showing ${offset + 1}–${offset + items.length} of ${total} turfs`
                    : "No turfs found"}
            </p>
            <label>
              Per page{" "}
              <select
                className="font-semibold text-navy py-2"
                value={limit}
                onChange={(e) => update("limit", e.target.value)}
              >
                {pageSizes.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <ActiveFilters filters={filters} update={update} />
          {loading ? (
            <div aria-hidden className={styles.grid}>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-48 rounded-xl bg-slate-100 motion-safe:animate-pulse"
                />
              ))}
            </div>
          ) : results.isError ? (
            <div role="alert" className="py-16 text-center">
              <p>Couldn’t load turfs. Try again or clear the filters.</p>
              <button
                className="mt-4 mr-5 underline"
                onClick={() => results.refetch()}
              >
                Retry
              </button>
              <button className="underline" onClick={clear}>
                Clear filters
              </button>
            </div>
          ) : items.length ? (
            <>
              <div className={styles.grid}>
                {items.map((turf) => (
                  <TurfCard key={turf.id} turf={turf} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={meta?.totalPages ?? 0}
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
