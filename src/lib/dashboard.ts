import type { AuthUser } from "@/types/auth";

export const dashboardHome = {
  PLAYER: "/dashboard/player",
  OWNER: "/dashboard/owner",
  ADMIN: "/dashboard/admin",
} as const satisfies Record<AuthUser["role"], string>;

export function canVisitDashboard(role: AuthUser["role"], pathname: string) {
  const home = dashboardHome[role];

  return (
    pathname === "/dashboard/profile" ||
    pathname === home ||
    pathname.startsWith(home + "/")
  );
}
