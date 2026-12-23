"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import Image from "next/image";
import { venueStatus } from "@/lib/owner/status";
import { demoAccount } from "@/lib/demo-account";
import { money } from "@/lib/player";
import type { Venue } from "@/types/owner";
import Modal from "../../../components/modal";
import { Pill } from "@/components/venue-card";

function label(t: Venue) {
  if (t.review === "activation") return "Approve turf";
  if (t.review === "deactivation") return "Approve deactivation";
  return t.active ? "Deactivate" : "Activate";
}
export default function ReviewList({ turfs }: { turfs: Venue[] }) {
  const [selected, select] = useState<Venue>();
  const router = useRouter();
  const change = useMutation({
    mutationFn: async (t: Venue) => {
      const result = await fetch("/api/admin/turfs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: t.id,
          action: t.active ? "deactivate" : "activate",
        }),
      });
      if (!result.ok)
        throw Error("Couldn’t update this turf. Reload to check its status.");
    },
    onSuccess: () => {
      select(undefined);
      router.refresh();
    },
  });
  return (
    <div className="player-dashboard" style={{ display: "block" }}>
      <main className="dash-main max-w-5xl">
        <div className="dash-heading flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1>Turf approvals</h1>
            <p>
              Admin demo · {turfs.filter((t) => t.review).length} requests
              awaiting review
            </p>
          </div>
          <button
            className="dash-button secondary"
            onClick={() => demoAccount({ action: "logout" })}
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
        {turfs.map((t) => (
          <article
            key={t.id}
            className="dash-box flex flex-wrap items-center gap-4 p-5"
          >
            <Image
              width={72}
              height={60}
              alt=""
              className="h-16 w-20 rounded-lg object-cover"
              src={t.photos[0]}
            />
            <div className="mr-auto min-w-0 wrap-anywhere">
              <h2>{t.name}</h2>
              <p className="dash-help">
                {t.area}, {t.city} · {t.sport} · {money(t.price)} / hour
              </p>
            </div>
            <Pill tone={t.review ? "gold" : t.active ? "positive" : "negative"}>
              {venueStatus(t)}
            </Pill>
            <button
              className={t.review ? "dash-button" : "dash-button secondary"}
              onClick={() => {
                change.reset();
                select(t);
              }}
            >
              {label(t)}
            </button>
          </article>
        ))}
        {selected && (
          <Modal title={selected.name} close={() => select(undefined)}>
            <p>{selected.description}</p>
            <p className="dash-help">
              {selected.address} · {selected.phone}
            </p>
            <p className="my-5">
              {selected.active
                ? "Deactivation stops new bookings. Existing bookings will be kept."
                : "Activation makes this turf and its available slots public in this demo."}
            </p>
            {change.error && <p role="alert">{change.error.message}</p>}
            <div className="dash-actions">
              <button
                className="dash-button secondary"
                onClick={() => select(undefined)}
              >
                Cancel
              </button>
              <button
                className="dash-button"
                disabled={change.isPending}
                onClick={() => change.mutate(selected)}
              >
                {label(selected)}
              </button>
            </div>
          </Modal>
        )}
      </main>
    </div>
  );
}
