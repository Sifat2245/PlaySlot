export type SlotSelection = {
  turfId: string;
  key: string;
  price: number;
  duration: number;
};

export type BookingHold = Omit<SlotSelection, "price"> & {
  id: string;
  venue: string;
  expiresAt: string;
  amount: number;
  status: "PENDING";
  payment: "UNPAID";
};
