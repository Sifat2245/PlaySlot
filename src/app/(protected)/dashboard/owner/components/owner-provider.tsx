"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { Overview, RequestRow } from "@/types/owner";
import { LoadState } from "../../components/common";
import { useReport } from "./api";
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
  const { data, isError, refetch } = useReport<Overview>("overview");
  const [detail, set] = useState<{ booking: RequestRow; reject: boolean }>();
  const [notice, notify] = useState("");

  useEffect(() => {
    if (!notice) return;

    const id = setTimeout(() => notify(""), 4000);

    return () => clearTimeout(id);
  }, [notice]);

  if (!data) return <LoadState failed={isError} retry={refetch} />;

  return (
    <Context.Provider
      value={{
        ...data,
        inspect: (booking, reject = false) => set({ booking, reject }),
        notify,
      }}
    >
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
