import type { AuthUser } from "@/types/auth";
import type { PlayerProfile } from "@/types/player";

export function authProfile(user: AuthUser): PlayerProfile {
  return {
    name: user.name,
    email: user.email,
    phone: user.phone ?? "",
    address: "",
    sports: [],
    avatar: "",
    provider: "Email",
    memberSince: user.createdAt.slice(0, 10),
  };
}
