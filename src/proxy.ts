import { NextResponse, type NextRequest } from "next/server";
import { canVisitDashboard, dashboardHome } from "@/lib/dashboard";
import { authHref } from "@/lib/auth-redirect";
import { getSessionUser } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authPage = pathname === "/login" || pathname === "/signup";

  let user;

  try {
    user = await getSessionUser(request);
  } catch {
    if (authPage) return NextResponse.next();

    return new NextResponse(
      "Unable to verify your session. Please try again.",
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  if (!user && authPage) return NextResponse.next();

  if (
    user &&
    (canVisitDashboard(user.role, pathname) ||
      (user.role === "PLAYER" && pathname.startsWith("/payment/")))
  ) {
    return NextResponse.next();
  }

  const destination = user
    ? dashboardHome[user.role]
    : authHref("/login", pathname + request.nextUrl.search);

  return NextResponse.redirect(new URL(destination, request.url), {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export const config = {
  matcher: ["/payment/:path*", "/dashboard/:path*", "/login", "/signup"],
};
