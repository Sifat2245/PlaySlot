import { X } from "lucide-react";
import type { TurfFiltersProps } from "@/types/turfs";

export default function ActiveFilters({
  filters,
  update,
}: Pick<TurfFiltersProps, "filters" | "update">) {
  const activeFilters = [
    "area",
    "size",
    "surface",
    "max",
    "time",
    "amenities",
  ].flatMap((key) =>
    (filters.get(key)?.split(",") ?? []).map((value) => ({ key, value })),
  );

  if (!activeFilters.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-5">
      {activeFilters.map(({ key, value }) => {
        const labels: Record<string, string> = {
          max: "Up to ৳" + value,
          size: value + "-a-side",
          time: value === "open" ? "Available" : value,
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
  );
}
