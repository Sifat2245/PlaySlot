import type { OwnerStore } from "@/types/owner";
import { platformData } from "./platform";
export function manageUser(
  store: OwnerStore,
  body: Record<string, unknown>,
  now: string,
) {
  const { action, role, reason, notes = "" } = body;
  const { users, current } = store.platform;
  const user = users.find((u) => u.id === body.id);
  if (!user) throw Error("User not found.");
  if (action === "block") {
    if (user.id === current) throw Error("You cannot block your own account.");
    if (
      typeof reason !== "string" ||
      !reason.trim() ||
      reason.length > 160 ||
      typeof notes !== "string" ||
      notes.length > 600
    )
      throw Error("Enter a blocking reason and check the notes.");
    user.block = { reason: reason.trim(), notes: notes.trim() };
  } else if (action === "unblock") delete user.block;
  else if (
    action === "role" &&
    (role === "Admin" || role === "Player" || role === "Turf Owner")
  ) {
    if (role === user.role) throw Error("Select a different role.");
    if (
      user.role === "Admin" &&
      !user.block &&
      !users.some((u) => u !== user && u.role === "Admin" && !u.block)
    )
      throw Error("Keep at least one active admin.");
    if (user.role === "Turf Owner") {
      const { courts, bookings } = platformData(store, now);
      if (
        courts.some((t) => t.owner.id === user.id && t.active) ||
        bookings.some(
          (b) =>
            b.owner.id === user.id &&
            (b.status === "Approved" ||
              b.status === "Pending" ||
              b.payment === "Refund pending"),
        )
      )
        throw Error(
          "Resolve active turfs, outstanding bookings and pending refunds before changing this owner's role.",
        );
    }
    user.role = role;
    if (current === user.id) {
      store.role = "signed-out";
      return { logout: true };
    }
  } else throw Error("Invalid user action.");
  return { ok: true };
}
export function manageCourt(store: OwnerStore, body: Record<string, unknown>) {
  const turf = [...store.turfs, ...store.platform.others].find(
    (t) => t.id === body.id && !t.deleted,
  );
  if (!turf) throw Error("Turf not found.");
  const { action } = body;
  if (action === "restore" && turf.suspended) {
    turf.suspended = false;
    turf.active = true;
  } else if (action === "suspend" && turf.active) {
    turf.active = false;
    turf.suspended = true;
  } else if (action === "activate" && !turf.active && !turf.suspended) {
    turf.active = true;
    delete turf.draft;
  } else if (action === "deactivate" && turf.active) turf.active = false;
  else throw Error("Status changed. Refresh the list and try again.");
  delete turf.review;
  return { ok: true };
}
