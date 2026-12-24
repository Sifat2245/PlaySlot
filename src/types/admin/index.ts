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
};

export type AccessEntry = {
  id: string;
  adminName: string;
  action: "ROLE_CHANGED" | "BLOCKED" | "UNBLOCKED";
  previousRole: Role;
  newRole: Role;
  reason: string | null;
  notes: string | null;
  createdAt: string;
};

export type Account = Pick<
  Member,
  "id" | "role" | "name" | "email" | "memberSince" | "provider" | "block"
> & {
  phone: string | null;
  address: string | null;
  stats: Record<string, number>;
  accessHistory: AccessEntry[];
};

export type Court = Pick<
  Venue,
  | "id"
  | "name"
  | "area"
  | "price"
  | "description"
  | "sport"
  | "address"
  | "open"
  | "close"
  | "amenities"
  | "active"
  | "suspended"
  | "review"
> & {
  image: string;
  owner: Pick<Account, "id" | "name" | "email" | "phone">;
  status: string;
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

export type DirectoryOverview = {
  metrics: Report["metrics"];
  growth: [string, number][];
  users: Pick<Account, "id" | "name" | "role" | "email" | "memberSince">[];
  turfs: Pick<Court, "id" | "name" | "image" | "area" | "price">[];
};

export type Analytics = Pick<DirectoryOverview, "users" | "turfs"> & {
  metrics: Report["metrics"];
  charts: Record<string, [string, number][]>;
  bookings: Activity[];
  payments: Activity[];
};

export type UserUpdate =
  | { id: string; action: "role"; role: string }
  | { id: string; action: "block"; reason: string; notes: string }
  | { id: string; action: "unblock" };

export type TurfUpdate = {
  id: string;
  action: "activate" | "deactivate" | "suspend" | "restore";
};
