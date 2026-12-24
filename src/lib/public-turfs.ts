import { io } from "next/cache";
import { cache } from "react";
import {
  getPublicTurfs,
  getPublicTurf,
} from "@/services/public/no-auth-turfs.service";

export const publicDirectory = cache(async () => {
  await io();
  return getPublicTurfs();
});

export const publicVenue = cache(async (slug: string) => {
  await io();
  return getPublicTurf(slug);
});
