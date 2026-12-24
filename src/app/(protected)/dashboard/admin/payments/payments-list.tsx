"use client";

import PageSkeleton from "./components/skeleton";
import { useAdminPayments } from "@/hooks/api/admin/payments";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminPayments() {
  const { filters, set } = useRegistryFilters();
  const report = useAdminPayments(filters);

  if (report.isPending) return <PageSkeleton />;
  return (
    <Registry view="payments" filters={filters} set={set} report={report} />
  );
}
