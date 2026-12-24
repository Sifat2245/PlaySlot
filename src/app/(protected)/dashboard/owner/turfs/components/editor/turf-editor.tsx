"use client";

import EditorSkeleton from "../../[slug]/edit/components/skeleton";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { blankVenue } from "@/lib/owner/defaults";
import { useSession } from "@/hooks/api/auth";
import type { Venue } from "@/types/owner";
import { LoadError } from "../../../../components/common";
import { useTurf, useCreateTurf, useEditTurf } from "@/hooks/api/owner/turfs";
import { authError } from "@/services/auth.service";
import { readVenue } from "@/lib/owner/forms";
import { useOwner } from "../../../components/owner-provider";
import { Heading } from "../../../components/shared";
import Basic from "./basic";
import Location from "./location";
import Availability from "./availability";
import Photos from "./photos";
import Facilities from "./facilities";

const list = "/dashboard/owner/turfs";

export function EditTurf({ id }: { id: string }) {
  const { data, isError, refetch } = useTurf(id);
  if (!data)
    return isError ? <LoadError retry={refetch} /> : <EditorSkeleton />;
  return <TurfEditor key={data.id} existing={data} />;
}

export default function TurfEditor({ existing }: { existing?: Venue }) {
  const id = existing?.id;
  const { notify } = useOwner();
  const router = useRouter();
  const { data: user } = useSession();
  const turf = existing ?? {
    ...blankVenue,
    phone: user?.businessPhone || user?.phone || "",
  };
  const [photos, setPhotos] = useState(turf?.photos || []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const create = useCreateTurf();
  const edit = useEditTurf();
  const save = id ? edit : create;

  function onSuccess() {
    notify(id ? "Changes saved." : "Turf submitted for admin approval.");
    router.push(list);
  }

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
            if (id) edit.mutate({ id, values }, { onSuccess });
            else create.mutate(values, { onSuccess });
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
          {!error && save.error && <p role="alert">{authError(save.error)}</p>}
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
