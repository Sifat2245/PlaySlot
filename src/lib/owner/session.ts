import "server-only";
import { demoOwner } from "@/dummy-data/owner";
import type { OwnerStore } from "@/types/owner";
import { getDhakaDateTime } from "@/lib/date-time";

export const sessionKey = "playslot-owner-demo";
export const localNow = () => getDhakaDateTime().replace(" ", "T");

// Each demo browser has an isolated, temporary business. Replace with the signed-in owner's database query.
const runtime = globalThis as typeof globalThis & {
  ownerDemos?: Map<string, OwnerStore>;
};
const sessions = (runtime.ownerDemos ??= new Map<string, OwnerStore>());
export function findSession(id?: string) {
  const store = id ? sessions.get(id) : undefined;
  if (store?.platform.current) {
    const member = store.platform.users.find(
      (u) => u.id === store.platform.current,
    );
    if (!member || member.block || roleId(member.role) !== store.role)
      store.role = "signed-out";
  }
  return store;
}
export function ownerSession(cookie?: string) {
  const saved = findSession(cookie);
  if (saved && cookie) return { id: cookie, store: saved };
  const id = crypto.randomUUID();
  const store = demoOwner(localNow().slice(0, 10));
  if (sessions.size >= 32) sessions.delete(sessions.keys().next().value!);
  sessions.set(id, store);
  return { id, store };
}
export function roleId(role: string) {
  return role === "Admin"
    ? "admin"
    : role === "Turf Owner"
      ? "owner"
      : "player";
}
export function renewSession(id: string, store: OwnerStore) {
  sessions.delete(id);
  const next = crypto.randomUUID();
  sessions.set(next, store);
  return next;
}
export function forgetOwner(id: string) {
  sessions.delete(id);
}
