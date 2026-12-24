"use client";

import { useAdminBookings } from "@/hooks/api/admin/bookings";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminBookings() {
  const { filters, set } = useRegistryFilters();
  const report = useAdminBookings(filters);

  return (
    <Registry view="bookings" filters={filters} set={set} report={report} />
  );
}
