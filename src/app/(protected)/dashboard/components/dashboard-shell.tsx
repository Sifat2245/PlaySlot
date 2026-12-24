"use client";

import { createContext, useContext } from "react";
import { authHref } from "@/lib/auth-redirect";
import { authProfile } from "@/lib/auth-profile";
import Link from "next/link";
import Image from "next/image";
import { redirect, useSelectedLayoutSegments } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  CircleUserRound,
  ArrowUpRight,
  ChevronRight,
  House,
  Store,
  Users,
} from "lucide-react";

import { canVisitDashboard, dashboardHome } from "@/lib/dashboard";
import { useSession } from "@/hooks/api/auth";
import type { AuthUser } from "@/types/auth";
import type { PlayerProfile } from "@/types/player";

const playerMenu = [
  { name: "Overview", href: "/dashboard/player", icon: LayoutDashboard },
  {
    name: "My bookings",
    href: "/dashboard/player/bookings",
    icon: CalendarDays,
  },
  { name: "Payments", href: "/dashboard/player/payments", icon: CreditCard },
  { name: "My profile", href: "/dashboard/profile", icon: CircleUserRound },
];

const ownerMenu = [
  { name: "Overview", href: "/dashboard/owner", icon: LayoutDashboard },
  { name: "My turfs", href: "/dashboard/owner/turfs", icon: Store },
  { name: "Bookings", href: "/dashboard/owner/bookings", icon: CalendarDays },
  { name: "Payments", href: "/dashboard/owner/payments", icon: CreditCard },
  { name: "Profile", href: "/dashboard/profile", icon: CircleUserRound },
];

const adminMenu = [
  { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
  { name: "Turfs", href: "/dashboard/admin/turfs", icon: Store },
  { name: "Bookings", href: "/dashboard/admin/bookings", icon: CalendarDays },
  { name: "Payments", href: "/dashboard/admin/payments", icon: CreditCard },
  { name: "Profile", href: "/dashboard/profile", icon: CircleUserRound },
];

const ProfileContext = createContext<{
  role: string;
  profile: PlayerProfile;
} | null>(null);

export function useProfile() {
  const value = useContext(ProfileContext);

  if (!value) throw Error("Missing player profile");

  return value;
}

export function Avatar({
  profile,
}: {
  profile: { name: string; avatar?: string };
}) {
  return (
    <span className="dash-avatar">
      {profile.avatar ? (
        <Image src={profile.avatar} alt="" width={92} height={92} unoptimized />
      ) : (
        profile.name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase()
      )}
    </span>
  );
}

export default function DashboardShell({
  children,
  user,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) {
  const session = useSession({ initialData: user });
  const member = session.data ?? user;
  const segments = useSelectedLayoutSegments();
  const current = "/dashboard/" + segments.join("/");

  const profile = authProfile(member);
  const role = { ADMIN: "Admin", OWNER: "Owner", PLAYER: "Player" }[
    member.role
  ];

  if (session.data === null) {
    const { pathname, search, hash } = window.location;
    redirect(authHref("/login", pathname + search + hash));
  }

  if (member.id !== user.id) {
    return <Link href="/">Account changed. Return home</Link>;
  }

  if (!canVisitDashboard(member.role, current))
    redirect(dashboardHome[member.role]);

  const menu =
    role === "Admin" ? adminMenu : role === "Owner" ? ownerMenu : playerMenu;

  const active = menu.find(
    (m) =>
      m.href === current ||
      (m.name === "My turfs" && current.startsWith(m.href + "/")),
  );

  if (!["owner", "player", "profile", "admin"].includes(segments[0]))
    return children;

  return (
    <ProfileContext.Provider key={role} value={{ profile, role }}>
      <div className="player-dashboard" data-role={role}>
        <aside className="dash-side">
          <Link href="/" className="dash-logo">
            <Image src="/icons/football.svg" alt="" width={38} height={38} />
            PlaySlot
          </Link>
          <span className="dash-section">{role} menu</span>
          <nav aria-label={role + " dashboard"}>
            {menu.map(({ name, href, icon: Icon }) => (
              <Link
                href={href}
                key={name}
                aria-current={active?.href === href ? "page" : undefined}
              >
                <Icon size={20} />
                {name}
              </Link>
            ))}
          </nav>
          <div className="dash-side-end">
            <Link href="/turfs">
              Explore turfs <ArrowUpRight size={18} />
            </Link>
            <Link href="/">
              <House size={18} />
              Back to home
            </Link>
          </div>
        </aside>
        <div className="dash-work">
          <header className="dash-top">
            <div className="dash-path">
              {role} dashboard <ChevronRight size={16} />{" "}
              <strong>{active?.name}</strong>
            </div>
            <Link className="dash-logo" href="/">
              <Image src="/icons/football.svg" width={32} height={32} alt="" />
              PlaySlot
            </Link>
            <Link
              href="/dashboard/profile"
              className="dash-user"
              aria-label="Open my profile"
            >
              <Avatar profile={profile} />
              <span>{profile.name}</span>
            </Link>
          </header>
          <main className="dash-main">{children}</main>
        </div>
      </div>
    </ProfileContext.Provider>
  );
}
