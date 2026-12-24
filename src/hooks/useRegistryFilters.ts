"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Filters } from "@/types/admin";

export function useRegistryFilters() {
  const query = useSearchParams();

  const [filters, set] = useState<Filters>(() =>
    Object.fromEntries(
      [...query].filter(([key]) =>
        [
          "q",
          "role",
          "status",
          "sort",
          "turf",
          "location",
          "sport",
          "payment",
          "from",
          "to",
          "owner",
          "method",
        ].includes(key),
      ),
    ),
  );

  return { filters, set };
}
