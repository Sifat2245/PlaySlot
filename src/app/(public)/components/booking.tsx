"use client";

import { useState } from "react";
import TurfCard from "../turfs/components/turf-card";
import BookingForm from "./booking-form";
import type { TurfListProps } from "@/types/turfs";

export default function Booking({ turfs }: TurfListProps) {
  const [selectedId, select] = useState<string>();
  const selected = turfs.find((turf) => turf.id === selectedId) ?? turfs[0];

  if (!selected)
    return (
      <section id="turfs" className="wrap block-space">
        <h2>No turfs available</h2>
      </section>
    );

  return (
    <section id="turfs" className="wrap block-space">
      <small>Demo court booking</small>
      <h2>
        Reserve your <span>pitch</span>
      </h2>
      <div className="booking">
        <div className="choices">
          {turfs.map((turf) => (
            <TurfCard
              key={turf.id}
              turf={turf}
              selected={selected.id === turf.id}
              onSelect={() => {
                select(turf.id);

                if (window.matchMedia("(max-width: 991px)").matches) {
                  requestAnimationFrame(() =>
                    document
                      .getElementById("quick-booking")
                      ?.scrollIntoView({ block: "start" }),
                  );
                }
              }}
            />
          ))}
        </div>
        <BookingForm key={selected.id} turf={selected} />
      </div>
    </section>
  );
}
