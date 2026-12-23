import "server-only";
import { demoOwner } from "@/dummy-data/owner";
import type { OwnerStore } from "@/types/owner";
import { getDhakaDateTime } from "@/lib/date-time";
import { authProfile } from "@/lib/auth-profile";
import { getSessionUser } from "@/lib/session";

export const localNow = () => getDhakaDateTime().replace(" ", "T");

// Only dashboard activity is simulated. The backend owns identity and permissions.
const runtime = globalThis as typeof globalThis & {
  ownerDemos?: Map<string, OwnerStore>;
};

const stores = (runtime.ownerDemos ??= new Map<string, OwnerStore>());

export async function dashboardStore() {
  const user = await getSessionUser();

  if (!user) return;

  const role =
    user.role === "ADMIN"
      ? "admin"
      : user.role === "OWNER"
        ? "owner"
        : "player";
  const saved = stores.get(user.id);

  const store =
    saved?.role === role ? saved : demoOwner(localNow().slice(0, 10), role);

  // Sample bookings reference these stable role IDs.
  const member = store.platform.users.find((u) => u.id === role);

  if (member) Object.assign(member, authProfile(user));
  else if (role === "admin") {
    store.platform.users.unshift({
      ...authProfile(user),
      id: role,
      role: "Admin",
    });
  }

  if (saved === store) return store;

  if (stores.size >= 32) stores.delete(stores.keys().next().value!);

  stores.set(user.id, store);

  return store;
}
