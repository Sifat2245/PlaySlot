"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationProps } from "@/types/shared";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  label = "Pagination",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const current = Math.min(totalPages, Math.max(1, page));
  const start = Math.max(2, Math.min(current - 1, totalPages - 3));
  const end = Math.min(totalPages - 1, start + 2);
  const pages = [1];

  for (let i = start; i <= end; i++) pages.push(i);

  pages.push(totalPages);
  const control =
    "inline-flex size-9 sm:size-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold cursor-pointer enabled:hover:border-olive disabled:opacity-40 disabled:cursor-not-allowed aria-[current=page]:border-lime-brand aria-[current=page]:bg-lime-brand";

  return (
    <nav
      aria-label={label}
      className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-navy"
    >
      <button
        type="button"
        className={control}
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>
      {pages.map((n, index) => (
        <div key={n} className="flex items-center gap-1 sm:gap-2">
          {index > 0 && n - pages[index - 1] > 1 && <span aria-hidden>…</span>}
          <button
            className={control}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={current === n ? "page" : undefined}
            onClick={() => {
              if (current !== n) onPageChange(n);
            }}
          >
            {n}
          </button>
        </div>
      ))}
      <button
        type="button"
        className={control}
        disabled={current === totalPages}
        onClick={() => onPageChange(current + 1)}
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
