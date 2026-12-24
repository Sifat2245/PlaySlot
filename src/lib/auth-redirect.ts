import type { AuthUser } from "@/types/auth";
import { canVisitDashboard, dashboardHome } from "./dashboard";

export function authHref(page: "/login" | "/signup", returnTo?: string | null) {
  return returnTo ? page + "?returnTo=" + encodeURIComponent(returnTo) : page;
}

export function afterLogin(role: AuthUser["role"], returnTo: string | null) {
  const fallback = dashboardHome[role];
  if (!returnTo?.startsWith("/") || returnTo.startsWith("//")) return fallback;

  // Normalize dot segments before checking permissions. Never redirect off-site.
  const base = "https://playslot.invalid";
  const url = URL.parse(returnTo, base);
  if (!url || url.origin !== base) return fallback;

  const path = url.pathname;
  const allowed =
    path === "/about" ||
    path === "/turfs" ||
    path.startsWith("/turfs/") ||
    canVisitDashboard(role, path) ||
    (role === "PLAYER" &&
      ["/payment/success", "/payment/cancel"].includes(path));

  return allowed ? path + url.search + url.hash : fallback;
}
