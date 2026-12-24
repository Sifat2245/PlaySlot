import type { AuthUser } from "@/types/auth";
import type { PlayerProfile } from "@/types/player";

export function authProfile(user: AuthUser): PlayerProfile {
  const avatar = user.images?.find((image) => image.kind === "AVATAR");
  const logo = user.images?.find((image) => image.kind === "LOGO");
  const imagePath = "/backend/api/v1/auth/me/images/";

  return {
    name: user.name,
    email: user.email,
    phone: user.phone ?? "",
    address: user.address ?? "",
    sports: user.sports ?? [],
    avatar: avatar ? imagePath + avatar.id : "",
    logo: logo ? imagePath + logo.id : "",
    business: user.business ?? "",
    businessPhone: user.businessPhone ?? "",
    businessAddress: user.businessAddress ?? "",
    provider: user.provider === "GOOGLE" ? "Google" : "Email",
    memberSince: user.createdAt.slice(0, 10),
  };
}
