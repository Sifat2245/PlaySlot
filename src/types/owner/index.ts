import type { Platform } from "@/types/admin";
import type { cities, facilities, sports, surfaces } from "@/lib/owner/options";
import type { BookingStatus, PaymentStatus } from "@/types/player";

export type OperatingHours = {
  open: string;
  close: string;
  duration: number;
  days: number[];
};

export type VenueInput = OperatingHours & {
  name: string;
  sport: (typeof sports)[number];
  description: string;
  kind: "Indoor" | "Outdoor";
  surface: (typeof surfaces)[number];
  players: number;
  lengthM: number;
  widthM: number;
  city: (typeof cities)[number];
  area: string;
  address: string;
  map: string;
  phone: string;
  price: number;
  horizon: number;
  photos: string[];
  amenities: (typeof facilities)[number][];
};

export type Command =
  | {
      action: "book";
      id: string;
      key: string;
      name: string;
      phone: string;
      paid: boolean;
      cash?: boolean;
      duration: number;
      price: number;
    }
  | { action: "record-payment"; id: string; cash?: boolean }
  | { action: "save"; id?: string; values: VenueInput }
  | {
      action: "request-deactivation" | "delete" | "approve" | "complete";
      id: string;
    }
  | { action: "reject"; id: string; reason: string }
  | ({ action: "generate"; id: string } & OperatingHours)
  | { action: "create" | "edit"; id: string; key: string; price: number }
  | { action: "remove" | "unblock"; id: string; key: string }
  | { action: "block"; id: string; keys: string[]; reason: string };

export type Venue = VenueInput & {
  id: string;
  slug: string;
  rating: number;
  active: boolean;
  suspended?: boolean;
  draft?: boolean;
  review?: "activation" | "deactivation";
  deleted?: boolean;
};
export type Listing = Venue & {
  slotCount: number;
  revenue: number;
  protected: boolean;
};
export type RequestRow = {
  id: string;
  turfId: string;
  venue: string;
  sport: string;
  date: string;
  start: string;
  duration: number;
  created: string;
  updated?: string;
  createdAt?: string;
  amount: number;
  status: BookingStatus;
  payment: PaymentStatus;
  reason?: string;
  direct?: boolean;
  player: { name: string; photo?: string; email?: string; phone: string };
  transaction: string;
  method: string;
  paidOn: string;
};
export type Slot = { duration: number; reason?: string; price?: number };
export type CalendarCell = Slot & { key: string; booking?: RequestRow };
export type OwnerStore = {
  platform: Platform;
  scheduleDay: string;
  role?: "admin" | "owner" | "player" | "signed-out";
  turfs: Venue[];
  bookings: RequestRow[];
  slots: Record<string, Record<string, Slot>>;
};
export type Totals = Record<BookingStatus, number>;
export type Overview = {
  today: string;
  turfs: Listing[];
  schedule: RequestRow[];
  recent: RequestRow[];
  income: { date: string; amount: number }[];
  counts: Totals;
  occupancy: number;
};
export type Results = {
  items: RequestRow[];
  total: number;
  page: number;
  pages: number;
};
export type BookingFilters = {
  q: string;
  turf: string;
  status: string;
  payment: string;
  date: string;
  sort: string;
  page: number;
};
