"use client";
import { useState } from "react";
import { MapPin, Layers, Zap } from "lucide-react";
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
          {turfs.map(({ id, name: title, area, surface, players, slots }) => (
            <button
              key={id}
              aria-pressed={selected.id === id}
              onClick={() => {
                select(id);
              }}
            >
              <b>{title}</b>
              <mark>
                {slots.some((slot) => slot.available)
                  ? "Available"
                  : "Fully booked"}
              </mark>
              <span>
                <MapPin />
                {area}
                <Layers />
                {surface}
                <Zap />
                {players}-a-side
              </span>
            </button>
          ))}
        </div>
        <BookingForm key={selected.id} turf={selected} />
      </div>
    </section>
  );
}
