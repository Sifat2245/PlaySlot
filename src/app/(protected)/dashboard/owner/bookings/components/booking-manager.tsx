"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heading } from "../../components/shared";
import Metrics from "../../components/metrics";
import BookingResults from "./booking-results";
import Filters from "./filters";
import BookForPlayer from "./book-for-player";

const defaults = {
  q: "",
  status: "",
  turf: "",
  date: "",
  payment: "",
  sort: "latest",
  page: 1,
};

export default function BookingManager() {
  const search = useSearchParams();

  const [filters, set] = useState({
    ...defaults,
    turf: search.get("turf") || "",
    status: search.get("status") || "",
  });

  return (
    <>
      <Heading
        title="Manage bookings"
        subtitle="Open a booking to review the player, payment and available actions."
      >
        <BookForPlayer
          date={filters.date}
          initialTurf={filters.turf}
          onBooked={(turf, date) => set({ ...defaults, turf, date })}
        />
      </Heading>
      <Metrics bookings />
      <section className="dash-box">
        <Filters
          filters={filters}
          update={(part) => set({ ...filters, ...part, page: 1 })}
          reset={() => set(defaults)}
        />
        <BookingResults
          filters={filters}
          onPage={(page) => {
            set({ ...filters, page });
            window.scrollTo(0, 0);
          }}
        />
      </section>
    </>
  );
}
