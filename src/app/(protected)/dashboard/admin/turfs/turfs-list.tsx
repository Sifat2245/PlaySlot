"use client";

import { useAllTurfs } from "@/hooks/api/admin";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminTurfs() {
  const { filters, set } = useRegistryFilters();
  const report = useAllTurfs(filters);

  return <Registry view="turfs" filters={filters} set={set} report={report} />;
}
