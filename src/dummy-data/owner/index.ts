import { platform } from "../admin";
import { turfs } from "@/dummy-data/turfs";
import { bookingKey, hour, shift } from "@/lib/owner/time";
import { generate } from "@/lib/owner/generate";
import type { OwnerStore, RequestRow, Venue, VenueInput } from "@/types/owner";
import { owner } from "./profile";

export const blankVenue: VenueInput = {
  name: "",
  sport: "Football",
  kind: "Outdoor",
  surface: "Artificial turf",
  players: 10,
  description: "",
  lengthM: 38,
  widthM: 22,
  city: "Dhaka",
  area: "",
  address: "",
  map: "",
  phone: owner.businessPhone!,
  price: 1500,
  open: "06:00",
  close: "23:00",
  days: [0, 1, 2, 3, 4, 5, 6],
  horizon: 30,
  duration: 60,
  photos: [],
  amenities: [],
};

const players = [
  "Arif Ahmed",
  "Hasan Ali",
  "Sifat Khan",
  "Tahmid Islam",
  "Adnan Karim",
  "Farhan Rahman",
  "Shakib Hossain",
  "Nabil Ahmed",
];

function seedVenues(): Venue[] {
  return turfs.map((t, i) => ({
    ...blankVenue,
    id: t.id,
    slug: t.slug,
    rating: t.rating,
    name: t.name,
    description: t.description,
    kind: i === 3 ? "Indoor" : "Outdoor",
    sport: i === 3 ? "Futsal" : i === 5 ? "Cricket" : "Football",
    surface: t.surface as Venue["surface"],
    players: t.players * 2,
    lengthM: t.lengthM,
    widthM: t.widthM,
    area: t.area,
    address: t.area + ", Dhaka",
    price: t.price,
    photos: [t.image, ...t.gallery],
    amenities: t.amenities as Venue["amenities"],
    active: i !== 6,
  }));
}

export function demoOwner(today: string, role: OwnerStore["role"]): OwnerStore {
  const venues = seedVenues();
  const others = venues.splice(7);

  const store: OwnerStore = {
    role,
    scheduleDay: today,
    platform: platform(today, others, players),
    turfs: venues,
    bookings: [],
    slots: {},
  };

  for (const t of venues) {
    store.slots[t.id] = {};
    generate(store, t, today);
    store.slots[t.id][shift(today, 1) + "T09:00"] = {
      duration: t.duration,
      reason: "Surface maintenance",
    };
  }

  function add(
    i: number,
    offset: number,
    h: number,
    status: RequestRow["status"],
    unpaid = false,
  ) {
    const t = venues[i],
      n = store.bookings.length,
      name = players[n % players.length];

    const created = shift(today, Math.min(0, offset - 1));

    const row: RequestRow = {
      id: "BK-" + (2048 - n),
      turfId: t.id,
      venue: t.name,
      sport: t.sport,
      date: shift(today, offset),
      start: hour(h),
      duration: t.duration,
      created,
      createdAt: created + "T00:00",
      amount: t.price,
      status,
      payment: unpaid
        ? "Unpaid"
        : status === "Rejected" || status === "Cancelled"
          ? "Refunded"
          : "Paid",
      transaction: "TXN-" + (78240 - n),
      method: n % 2 ? "Visa •••• 4242" : "Mastercard •••• 4444",
      paidOn: created,
      player: {
        name,
        email: name.toLowerCase().replace(" ", ".") + "@playslot.example",
        phone: "+880 0000 00000" + (n % 8),
        photo: "/team/team-img-" + ((n % 4) + 1) + ".png",
      },
    };

    if (status === "Rejected") row.reason = "Venue unavailable";

    store.bookings.push(row);
    store.slots[t.id][bookingKey(row)] ??= { duration: row.duration };
  }

  add(0, 1, 10, "Pending");
  add(1, 2, 17, "Pending");
  add(0, 1, 11, "Pending", true);
  add(3, 3, 19, "Pending");
  add(2, 1, 17, "Pending");
  add(4, 4, 18, "Pending");
  add(0, 1, 7, "Approved");
  add(1, 2, 8, "Approved");
  add(0, 0, 6, "Completed");
  add(1, 0, 10, "Approved");
  add(2, 0, 16, "Approved");
  add(0, 0, 18, "Pending");
  add(0, 0, 20, "Approved");

  for (let d = 1; d <= 85; d++)
    for (let j = 0; j < 1 + ((d * 7) % 5); j++)
      add(
        (d + j) % 7,
        -d,
        8 + j * 2,
        d % 13 === 0 ? "Rejected" : d % 8 === 0 ? "Cancelled" : "Completed",
      );

  return store;
}
