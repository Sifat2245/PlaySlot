"use client";
import { createContext, useContext } from "react";
import { useDashboardProfile } from "./use-dashboard-profile";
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
} from "lucide-react";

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
  { name: "Profile", href: "/dashboard/profile", icon: CircleUserRound },
];
const ProfileContext = createContext<{
  role: string;
  profile: PlayerProfile;
  save: (p: PlayerProfile) => void;
} | null>(null);
export function useProfile() {
  const value = useContext(ProfileContext);
  if (!value) throw Error("Missing player profile");
  return value;
}
export function Avatar({ profile }: { profile: PlayerProfile }) {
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
  sessionRole,
}: {
  sessionRole?: "admin" | "owner" | "player";
  children: React.ReactNode;
}) {
  const segments = useSelectedLayoutSegments();
  const current = "/dashboard/" + segments.join("/");
  const { profile, save, ready, role } = useDashboardProfile(
    segments[0],
    sessionRole,
  );
  if (sessionRole === "admin" && segments[0] !== "admin")
    redirect("/dashboard/admin/turfs");
  if (
    sessionRole &&
    sessionRole !== "admin" &&
    segments[0] !== sessionRole &&
    segments[0] !== "profile"
  )
    redirect("/dashboard/" + sessionRole);
  const menu = role === "Owner" ? ownerMenu : playerMenu;
  const active = menu.find(
    (m) =>
      m.href === current ||
      (m.name === "My turfs" && current.startsWith(m.href + "/")),
  );
  if (!["owner", "player", "profile"].includes(segments[0])) return children;
  return (
    <ProfileContext.Provider key={role} value={{ profile, save, role }}>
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
            <span className="demo-label">Demo mode</span>
            <Link
              href="/dashboard/profile"
              className="dash-user"
              aria-label="Open my profile"
            >
              <Avatar profile={profile} />
              <span>{profile.name}</span>
            </Link>
          </header>
          <main className="dash-main">
            {ready ? children : <div role="status">Loading dashboard…</div>}
          </main>
        </div>
      </div>
    </ProfileContext.Provider>
  );
}
