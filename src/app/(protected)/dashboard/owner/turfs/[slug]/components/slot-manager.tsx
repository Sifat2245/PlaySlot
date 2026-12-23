"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarPlus, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { shift } from "@/lib/owner/time";
import { useOwner } from "../../../components/owner-provider";
import { Heading } from "../../../components/shared";
import Generate from "./generate";
import Schedule from "./schedule";

export default function SlotManager({ id }: { id: string }) {
  const { today, turfs } = useOwner();
  const [date, go] = useState(today);
  const [weekly, toggle] = useState(false);
  const [generating, showGenerate] = useState(false);
  const [edit, open] = useState<string>();
  const turf = turfs.find((t) => t.id === id || t.slug === id);

  if (!turf)
    return (
      <Heading
        title="Turf not found"
        subtitle="This turf is unavailable in your account."
      >
        <Link className="dash-button" href="/dashboard/owner/turfs">
          My turfs
        </Link>
      </Heading>
    );

  const last = shift(today, turf.horizon - 1);

  return (
    <>
      <Heading title="Manage slots" subtitle={turf.name + " · Dhaka time"}>
        <button className="dash-button secondary" onClick={() => open(date)}>
          <Plus size={18} />
          Add slot
        </button>
        <button className="dash-button" onClick={() => showGenerate(true)}>
          <CalendarPlus size={18} />
          Generate slots
        </button>
      </Heading>
      <div className="owner-calendar dash-box">
        <div className="dash-form calendar-controls">
          <div className="date-controls">
            <button
              className="dash-icon"
              aria-label="Previous day"
              onClick={() => go(shift(date, -1))}
            >
              <ChevronLeft size={18} />
            </button>
            <input
              type="date"
              aria-label="Schedule date"
              value={date}
              onChange={(e) => {
                if (e.target.value) go(e.target.value);
              }}
            />
            <button
              className="dash-icon"
              aria-label="Next day"
              onClick={() => go(shift(date, 1))}
            >
              <ChevronRight size={18} />
            </button>
            <button className="dash-button secondary" onClick={() => go(today)}>
              Today
            </button>
          </div>
          <div className="owner-switch">
            <button aria-pressed={!weekly} onClick={() => toggle(false)}>
              Daily
            </button>
            <button aria-pressed={weekly} onClick={() => toggle(true)}>
              Weekly
            </button>
          </div>
        </div>
        {!turf.active && (
          <p className="dialog-note">
            {turf.review === "activation"
              ? "Pending admin approval. You can prepare slots before bookings open."
              : "Inactive turf. New bookings are disabled."}
          </p>
        )}
      </div>
      <Schedule
        key={turf.id + date + weekly}
        {...{ date, turf, weekly, last, go, edit, open }}
      />
      {generating && <Generate turf={turf} close={() => showGenerate(false)} />}
    </>
  );
}
