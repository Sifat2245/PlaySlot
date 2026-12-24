"use client";

import PageSkeleton from "./components/skeleton";
import { useAdminBookings } from "@/hooks/api/admin/bookings";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminBookings() {
  const { filters, set } = useRegistryFilters();
  const report = useAdminBookings(filters);

  if (report.isPending) return <PageSkeleton />;
  return (
    <Registry view="bookings" filters={filters} set={set} report={report} />
  );
}
