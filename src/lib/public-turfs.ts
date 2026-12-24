import { io } from "next/cache";
import { cache } from "react";
import {
  getPublicTurfs,
  getTurfAreas,
  getPublicTurf,
} from "@/services/public/no-auth-turfs.service";

export const featuredTurfs = cache(async () => {
  await io();
  return (await getPublicTurfs("limit=3")).data;
});

export const publicAreas = cache(async () => {
  await io();
  return getTurfAreas();
});

export const publicVenue = cache(async (slug: string) => {
  await io();
  return getPublicTurf(slug);
});
