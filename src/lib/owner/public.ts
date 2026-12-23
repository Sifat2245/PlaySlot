import { io } from "next/cache";
import { cookies } from "next/headers";
import { turfs } from "@/dummy-data/turfs";
import { owner } from "@/dummy-data/owner/profile";
import type { Turf, TurfSlot } from "@/types/turfs";
import type { OwnerStore, Venue } from "@/types/owner";
import { rollBookingWindow } from "./generate";
import { calendar } from "./slots";
import { shift } from "./time";
import { findSession, localNow, sessionKey } from "./session";

function publicTurf(
  store: OwnerStore,
  t: Venue,
  view: "directory" | "featured" | "detail",
): Turf {
  const now = localNow();
  const today = now.slice(0, 10);
  const schedule: Record<string, TurfSlot[]> = {};
  const cells = calendar(store, t, today, t.horizon);
  for (const key of Object.keys(cells).sort()) {
    const slot = cells[key];
    const [date, time] = key.split("T");
    const available = t.active && !slot.booking && !slot.reason && key > now;
    (schedule[date] ??= []).push({
      time,
      available,
      blocked: !!slot.reason,
      price: slot.price,
      duration: slot.duration,
    });
  }
  const slots =
    Object.values(schedule).find((group) => group.some((s) => s.available)) ??
    [];
  return {
    id: t.id,
    slug: t.slug,
    name: t.name,
    area: t.area,
    city: t.city,
    address: t.address,
    map: t.map,
    description: t.description,
    price: t.price,
    duration: t.duration,
    active: t.active,
    sport: t.sport,
    players: t.players,
    surface: t.surface,
    lengthM: t.lengthM,
    widthM: t.widthM,
    rating: t.rating,
    amenities: t.amenities,
    image: t.photos[0],
    gallery: view === "detail" ? t.photos.slice(1) : [],
    owner: { name: owner.name, email: owner.email, phone: t.phone, demo: true },
    slots,
    schedule: view !== "directory" ? schedule : undefined,
    lastDate: shift(today, t.horizon - 1),
  };
}
async function currentBusiness() {
  await io();
  const jar = await cookies();
  const store = findSession(jar.get(sessionKey)?.value);
  if (store) rollBookingWindow(store, localNow());
  return store;
}
export async function publicDirectory(
  view: "directory" | "featured" = "directory",
): Promise<Turf[]> {
  const store = await currentBusiness();
  if (!store) return turfs;
  const ids = new Set(store.turfs.map((t) => t.id));
  return [
    ...store.turfs
      .filter((t) => t.active && !t.deleted)
      .map((t) => publicTurf(store, t, view)),
    ...turfs.filter(
      (t) =>
        !ids.has(t.id) &&
        store.platform.others.some((v) => v.id === t.id && v.active),
    ),
  ];
}
export async function publicVenue(slug: string): Promise<Turf | undefined> {
  const store = await currentBusiness();
  const venue = store?.turfs.find((t) => t.slug === slug);
  if (store && venue)
    return venue.deleted ||
      (!venue.active &&
        store.role &&
        store.role !== "owner" &&
        store.role !== "admin")
      ? undefined
      : publicTurf(store, venue, "detail");
  if (store?.platform.others.some((v) => v.slug === slug && !v.active))
    return undefined;
  return turfs.find((t) => t.slug === slug);
}
