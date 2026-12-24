"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { Overview, OwnerActivity, RequestRow } from "@/types/owner";
import { getDhakaDateTime } from "@/lib/date-time";
import { LoadState } from "../../components/common";
import { useOwnerActivity } from "@/hooks/api/owner/overview";
import { useMyTurfs } from "@/hooks/api/owner/turfs";
import BookingDrawer from "../bookings/components/booking-drawer";

type OwnerContext = Overview & {
  inspect: (booking: RequestRow, reject?: boolean) => void;
  notify: (message: string) => void;
};

const Context = createContext<OwnerContext | null>(null);

export function useOwner() {
  const context = useContext(Context);

  if (!context) throw Error("Missing owner data");

  return context;
}

export default function OwnerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const listings = useMyTurfs();
  const activity = useOwnerActivity();
  const [detail, set] = useState<{ booking: RequestRow; reject: boolean }>();
  const [notice, notify] = useState("");

  useEffect(() => {
    if (!notice) return;

    const id = setTimeout(() => notify(""), 4000);

    return () => clearTimeout(id);
  }, [notice]);

  if (!listings.data)
    return <LoadState failed={listings.isError} retry={listings.refetch} />;

  const { stats, ...data }: OwnerActivity = activity.data ?? {
    today: getDhakaDateTime().slice(0, 10),
    stats: {},
    income: [],
    recent: [],
    schedule: [],
    occupancy: 0,
    counts: {
      Approved: 0,
      Pending: 0,
      Completed: 0,
      Rejected: 0,
      Cancelled: 0,
    },
  };
  const turfs = listings.data.map((turf) => ({
    ...turf,
    ...(stats[turf.id] ?? { slotCount: 0, revenue: 0, protected: true }),
  }));

  return (
    <Context.Provider
      value={{
        ...data,
        turfs,
        inspect: (booking, reject = false) => set({ booking, reject }),
        notify,
      }}
    >
      {activity.isError && (
        <p role="alert" className="dash-box p-4">
          Booking and slot data is unavailable. Activity totals may be
          incomplete.{" "}
          <button className="underline" onClick={() => activity.refetch()}>
            Retry
          </button>
        </p>
      )}
      {children}
      {detail && (
        <BookingDrawer
          {...detail}
          close={() => set(undefined)}
          notify={notify}
        />
      )}
      {notice && (
        <button className="owner-toast" onClick={() => notify("")}>
          <span role="status">{notice}</span> ×
        </button>
      )}
    </Context.Provider>
  );
}
