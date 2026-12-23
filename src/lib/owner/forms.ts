import { parseVenue } from "./venue-input";

export function readHours(data: FormData) {
  return {
    open: String(data.get("open")),
    close: String(data.get("close")),
    duration: Number(data.get("duration")),
    days: data.getAll("days").map(Number),
  };
}

export function readVenue(form: HTMLFormElement, photos: string[]) {
  const data = new FormData(form);

  return parseVenue({
    ...Object.fromEntries(data),
    ...readHours(data),
    photos,
    players: Number(data.get("players")),
    price: Number(data.get("price")),
    lengthM: Number(data.get("lengthM")),
    widthM: Number(data.get("widthM")),
    horizon: Number(data.get("horizon")),
    amenities: data.getAll("amenities"),
  });
}
