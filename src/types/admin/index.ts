import type { PlayerProfile, PlayerBooking } from "@/types/player";
import type { RequestRow, Venue } from "@/types/owner";

export type Role = "Admin" | "Player" | "Turf Owner";
export type Member = PlayerProfile & {
  id: string;
  role: Role;
  block?: { reason: string; notes: string };
};
export type Platform = {
  users: Member[];
  others: Venue[];
  playerBookings: PlayerBooking[];
  current?: string;
};
export type Account = Member & { stats: Record<string, string | number> };
export type Court = Omit<Venue, "photos"> & {
  image: string;
  owner: Member;
  status: string;
  bookings: number;
  volume: number;
};
export type Activity = RequestRow & {
  owner: Member;
  updated: string;
  intent?: string;
  refund?: string;
};
export type View = "users" | "turfs" | "bookings" | "payments";
export type Row = Account | Court | Activity;
export type Filters = Record<string, string>;
export type Report = {
  metrics: Record<string, number>;
  items: Row[];
  total: number;
  page: number;
  pages: number;
  options: Record<string, string[]>;
  current: string;
};
export type Analytics = {
  metrics: Report["metrics"];
  charts: Record<string, [string, number][]>;
  users: Member[];
  turfs: Court[];
  bookings: Activity[];
  payments: Activity[];
};
