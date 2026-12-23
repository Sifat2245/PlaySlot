import { admin } from "./profile";
import { owner } from "../owner/profile";
import { player } from "../player/profile";
import { turfs } from "../turfs";
import { demoBookings } from "../player/bookings";
import { shift } from "@/lib/owner/time";
import type { Member, Platform } from "@/types/admin";
import type { Venue } from "@/types/owner";

export function platform(
  today: string,
  others: Venue[],
  names: string[],
): Platform {
  const users: Member[] = [
    { ...admin, id: "admin", role: "Admin" },
    { ...owner, id: "owner", role: "Turf Owner" },
    { ...player, id: "player", role: "Player" },
  ];
  others.forEach((venue, i) => {
    const { name, email, phone } = turfs.find((t) => t.id === venue.id)!.owner;
    users.push({
      ...owner,
      id: "owner-" + venue.id,
      role: "Turf Owner",
      name,
      email,
      phone,
      address: venue.address,
      memberSince: shift(today, -(4 + i * 10)),
      business: venue.name,
    });
  });
  [
    ...names,
    "Rahat Kabir",
    "Aisha Ahmed",
    "Fahim Khan",
    "Tania Akter",
    "Nadia Sultana",
    "Sami Yusuf",
    "Abir Haque",
    "Safa Rahman",
    "Rayan Khan",
    "Ritu Akter",
    "Nafis Hasan",
    "Adiba Noor",
  ].forEach((name, i) => {
    users.push({
      ...player,
      id: "u" + i,
      role: "Player",
      name,
      email: name.toLowerCase().replaceAll(" ", ".") + "@playslot.example",
      phone: "+880 0000 " + String(i + 12).padStart(6, "0"),
      avatar: "/team/team-img-" + ((i % 4) + 1) + ".png",
      provider: i % 3 ? "Email" : "Google",
      memberSince: shift(
        today,
        i < names.length
          ? -100 - i * 4
          : -Math.floor((i - names.length) ** 1.7),
      ),
      ...(i === 10 || i === 14
        ? { block: { reason: "Repeated no-shows", notes: "" } }
        : {}),
    });
  });
  return { users, others, playerBookings: demoBookings(today) };
}
