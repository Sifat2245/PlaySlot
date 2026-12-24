import type { OperatingHours, VenueInput } from "@/types/owner";
import { minutes } from "../date-time";
import { cities, facilities, sports, surfaces } from "./options";

export function text(value: unknown, max = 150) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max)
    throw Error("Check the required text fields and their lengths.");

  return value.trim();
}

export function positive(value: unknown, max: number, whole = true) {
  if (
    typeof value !== "number" ||
    !(value > 0 && value <= max) ||
    (whole && !Number.isInteger(value))
  )
    throw Error(
      "Enter a positive " +
        (whole ? "whole " : "") +
        "number up to " +
        max +
        ".",
    );

  return value;
}

function choice<T extends string>(value: unknown, options: readonly T[]) {
  const match = options.find((option) => option === value);

  if (!match) throw Error("Choose one of the available options.");

  return match;
}

export const isTime = (value: unknown): value is string =>
  typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

export function parseHours({
  open,
  close,
  duration,
  days,
}: Record<string, unknown>): OperatingHours {
  if (!isTime(open) || !isTime(close) || close <= open)
    throw Error("Closing time must be later than opening time.");

  if (
    typeof duration !== "number" ||
    !Number.isInteger(duration) ||
    duration < 1
  )
    throw Error("Enter a duration in whole minutes.");

  if (duration > minutes(close) - minutes(open))
    throw Error("The slot duration must fit between opening and closing.");

  if (
    !Array.isArray(days) ||
    !days.length ||
    days.length > 7 ||
    days.some((day) => !Number.isInteger(day) || day < 0 || day > 6)
  )
    throw Error("Choose at least one operating day.");

  return { open, close, duration, days };
}

const image =
  /^(?:\/[\w/-]+\.(?:png|jpe?g|webp)|data:image\/(?:webp|jpeg);base64,[A-Za-z0-9+/=]+)$/;

export function parseVenue(value: unknown): VenueInput {
  if (!value || typeof value !== "object") throw Error("Missing turf details.");

  const fields = value as Record<string, unknown>;
  const { map, photos, amenities } = fields;

  if (
    typeof map !== "string" ||
    map.length > 500 ||
    (map && (!URL.canParse(map) || !/^https?:\/\//i.test(map)))
  )
    throw Error("Enter a valid map URL.");

  const phone = text(fields.phone);

  if (
    !/^\+?[\d ()-]{7,25}$/.test(phone) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))
  )
    throw Error("Enter a valid contact number.");

  if (
    !Array.isArray(photos) ||
    !photos.length ||
    photos.length > 8 ||
    photos.some(
      (p) => typeof p !== "string" || p.length > 1500000 || !image.test(p),
    )
  )
    throw Error("Upload a cover image and up to seven additional photos.");

  if (!Array.isArray(amenities) || amenities.length > facilities.length)
    throw Error("Check the facilities list.");

  // Only copy owner-editable fields. Approval and identity belong to the server.
  return {
    ...parseHours(fields),
    name: text(fields.name, 70),
    sport: choice(fields.sport, sports),
    description: text(fields.description, 2000),
    kind: choice(fields.kind, ["Indoor", "Outdoor"]),
    surface: choice(fields.surface, surfaces),
    players: positive(fields.players, 100),
    lengthM: positive(fields.lengthM, 500, false),
    widthM: positive(fields.widthM, 500, false),
    city: choice(fields.city, cities),
    area: text(fields.area),
    address: text(fields.address, 350),
    map,
    phone,
    price: positive(fields.price, 1000000),
    horizon: positive(fields.horizon, 90),
    photos,
    amenities: amenities.map((item) => choice(item, facilities)),
  };
}
