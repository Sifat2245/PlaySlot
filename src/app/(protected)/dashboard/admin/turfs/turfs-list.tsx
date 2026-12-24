"use client";

import PageSkeleton from "./components/skeleton";
import { useAllTurfs } from "@/hooks/api/admin/turfs";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminTurfs() {
  const { filters, set } = useRegistryFilters();
  const report = useAllTurfs(filters);

  if (report.isPending) return <PageSkeleton />;
  return <Registry view="turfs" filters={filters} set={set} report={report} />;
}
