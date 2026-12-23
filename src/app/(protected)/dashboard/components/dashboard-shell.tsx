"use client";
import { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { useSelectedLayoutSegments } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  CircleUserRound,
  ArrowUpRight,
  ChevronRight,
  House,
} from "lucide-react";
import { player } from "@/dummy-data/player/profile";
import type { PlayerProfile } from "@/types/player";

const menu = [
  { name: "Overview", href: "/dashboard/player", icon: LayoutDashboard },
  {
    name: "My bookings",
    href: "/dashboard/player/bookings",
    icon: CalendarDays,
  },
  { name: "Payments", href: "/dashboard/player/payments", icon: CreditCard },
  { name: "My profile", href: "/dashboard/profile", icon: CircleUserRound },
];
const key = "playslot-demo-player";
const ProfileContext = createContext<{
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
}: {
  children: React.ReactNode;
}) {
  const segments = useSelectedLayoutSegments();
  const current = "/dashboard/" + segments.join("/");
  const client = useQueryClient();
  const { data: profile = player, isSuccess: ready } = useQuery<PlayerProfile>({
    queryKey: [key],
    staleTime: Infinity,
    queryFn: () => {
      try {
        const saved = localStorage.getItem(key);
        if (saved) return { ...player, ...JSON.parse(saved) };
      } catch {
        /* Storage may be unavailable. */
      }
      return player;
    },
  });
  function save(next: PlayerProfile) {
    localStorage.setItem(key, JSON.stringify(next));
    client.setQueryData([key], next);
  }
  if (!["profile", "player"].includes(segments[0])) return children;
  return (
    <ProfileContext.Provider value={{ profile, save }}>
      <div className="player-dashboard">
        <aside className="dash-side">
          <Link href="/" className="dash-logo">
            <Image src="/icons/football.svg" alt="" width={38} height={38} />
            PlaySlot
          </Link>
          <span className="dash-section">Player menu</span>
          <nav aria-label="Player dashboard">
            {menu.map(({ name, href, icon: Icon }) => (
              <Link
                href={href}
                key={name}
                aria-current={current === href ? "page" : undefined}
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
              Player dashboard <ChevronRight size={16} />{" "}
              <strong>{menu.find((m) => m.href === current)?.name}</strong>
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
