"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { blankVenue } from "@/dummy-data/owner";
import { readVenue } from "@/lib/owner/forms";
import { useOwner } from "../../../components/owner-provider";
import { useCommand } from "../../../components/api";
import { Heading, Problem } from "../../../components/shared";
import Basic from "./basic";
import Location from "./location";
import Availability from "./availability";
import Photos from "./photos";
import Facilities from "./facilities";

const list = "/dashboard/owner/turfs";

export default function TurfEditor({ id }: { id?: string }) {
  const { turfs, notify } = useOwner();
  const router = useRouter();
  const turf = id ? turfs.find((t) => t.id === id) : blankVenue;
  const [photos, setPhotos] = useState(turf?.photos || []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const save = useCommand((m) => {
    notify(m);
    router.push(list);
  });

  if (!turf)
    return <Link href={list}>Turf not found. Return to my turfs.</Link>;

  return (
    <>
      <Heading
        title={id ? "Edit turf" : "Add new turf"}
        subtitle="Set up your listing, photos and slot schedule."
      />
      <form
        className="owner-editor"
        onSubmit={(e) => {
          e.preventDefault();

          try {
            const values = readVenue(e.currentTarget, photos);
            setError("");
            save.mutate({ action: "save", id, values });
          } catch (error) {
            setError(
              error instanceof Error
                ? error.message
                : "Check your turf details.",
            );
          }
        }}
      >
        <div>
          <Basic turf={turf} />
          <Location turf={turf} />
          <Availability turf={turf} editing={!!id} />
        </div>
        <div>
          <Photos {...{ photos, setPhotos, busy, setBusy }} />
          <Facilities items={turf.amenities} />
        </div>
        <div className="editor-actions span-full">
          {error && <p role="alert">{error}</p>}
          <Problem error={save.error} />
          <Link href={list} className="dash-button secondary">
            Cancel
          </Link>
          <button className="dash-button" disabled={busy || save.isPending}>
            {save.isPending
              ? "Saving…"
              : id
                ? "Save changes"
                : "Submit for approval"}
          </button>
        </div>
      </form>
    </>
  );
}
