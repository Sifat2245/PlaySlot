"use client";

import PageSkeleton from "./components/skeleton";
import { useAllUsers } from "@/hooks/api/admin/users";
import { useRegistryFilters } from "@/hooks/useRegistryFilters";
import Registry from "../components/registry";

export default function AdminUsers() {
  const { filters, set } = useRegistryFilters();
  const report = useAllUsers(filters);

  if (report.isPending) return <PageSkeleton />;
  return <Registry view="users" filters={filters} set={set} report={report} />;
}
