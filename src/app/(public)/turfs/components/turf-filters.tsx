import { SlidersHorizontal } from "lucide-react";
import type { TurfFiltersProps } from "@/types/turfs";
import styles from "../turfs.module.css";

export default function TurfFilters({
  options,
  filters,
  update,
  clear,
}: TurfFiltersProps) {
  const { areas, times, sizes, surfaces, amenities, maxPrice: cap } = options;
  const groups = [
    { name: "size", title: "Team size", options: sizes.map(String) },
    { name: "surface", title: "Playing surface", options: surfaces },
    { name: "amenities", title: "Amenities", options: amenities },
  ];

  return (
    <div className={styles.filters}>
      <div className="flex items-center justify-between">
        <h2 className="font-heading flex gap-2 items-center text-xl font-semibold">
          <SlidersHorizontal size={18} />
          Filters
        </h2>
        <button
          onClick={clear}
          className="text-sm font-medium underline underline-offset-4"
        >
          Clear all
        </button>
      </div>
      <label>
        Location
        <select
          value={filters.get("area") || ""}
          onChange={(e) => update("area", e.target.value)}
        >
          <option value="">All areas</option>
          {areas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <label>
        Available time
        <select
          value={filters.get("time") || ""}
          onChange={(e) => update("time", e.target.value)}
        >
          <option value="">Any time</option>
          <option value="open">Any available slot</option>
          {times.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Max price / hour{" "}
        <strong className="float-right">
          ৳{Number(filters.get("max") || cap).toLocaleString("en-US")}
        </strong>
        <input
          type="range"
          min={0}
          max={cap}
          step={1}
          value={filters.get("max") || cap}
          onChange={(e) =>
            update("max", +e.target.value === cap ? "" : e.target.value)
          }
        />
      </label>
      {groups.map(({ name, title, options }) => {
        const selected = filters.get(name)?.split(",") || [];

        return (
          <fieldset key={name}>
            <legend>{title}</legend>
            {options.map((option) => (
              <label key={option}>
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={(e) =>
                    update(
                      name,
                      (e.target.checked
                        ? [...selected, option]
                        : selected.filter((x) => x !== option)
                      ).join(","),
                    )
                  }
                />
                {option}
                {name === "size" ? "-a-side" : ""}
              </label>
            ))}
          </fieldset>
        );
      })}
    </div>
  );
}
