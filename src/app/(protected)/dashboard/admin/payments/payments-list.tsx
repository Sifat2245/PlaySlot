"use client";

import { useAdminPayments } from "@/hooks/api/admin/payments";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminPayments() {
  const { filters, set } = useRegistryFilters();
  const report = useAdminPayments(filters);

  return (
    <Registry view="payments" filters={filters} set={set} report={report} />
  );
}
