"use client";

import PageSkeleton from "./components/skeleton";
import { useOwnerPayments } from "@/hooks/api/owner/payments";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../../admin/components/registry";

export default function OwnerPayments() {
  const { filters, set } = useRegistryFilters();
  const report = useOwnerPayments(filters);

  if (report.isPending) return <PageSkeleton />;
  return (
    <Registry
      view="payments"
      scope="owner"
      filters={filters}
      set={set}
      report={report}
    />
  );
}
