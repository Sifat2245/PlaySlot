export type BookingStatus =
  "Pending" | "Approved" | "Completed" | "Cancelled" | "Rejected";

export type PaymentStatus =
  "Unpaid" | "Processing" | "Failed" | "Paid" | "Refund pending" | "Refunded";

export type PlayerBooking = {
  id: string;
  venue: string;
  slug: string;
  image: string;
  sport: string;
  address: string;
  owner: { name: string; phone: string; email: string };
  date: string;
  start: string;
  duration: number;
  amount: number;
  status: BookingStatus;
  payment: PaymentStatus;
  reason?: string;
  createdAt?: string;
  updated?: string;
  transactionId: string;
  paymentDate: string;
  method: string;
};

export type PlayerSummary = {
  total: number;
  upcoming: number;
  completed: number;
  spent: number;
  successful: number;
  refunded: number;
  next?: PlayerBooking;
  lastPlayed?: PlayerBooking;
};

export type ListFilters = {
  q: string;
  status: string;
  from: string;
  to: string;
  sort: "latest" | "oldest";
  page: number;
};

export type PlayerResponse = {
  items: PlayerBooking[];
  summary: PlayerSummary;
  page: number;
  pages: number;
  total: number;
  limit: number;
};

export type PlayerView = "overview" | "bookings" | "payments";
export type BookingAction = "cancel" | "pay";

export type PlayerProfile = {
  name: string;
  email: string;
  phone: string;
  address: string;
  sports: string[];
  avatar: string;
  provider: "Email" | "Google";
  memberSince: string;
  logo?: string;
  business?: string;
  businessPhone?: string;
  businessAddress?: string;
};

export type PasswordValues = {
  current: string;
  password: string;
  confirm: string;
};
