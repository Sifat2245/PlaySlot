"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { authHref } from "@/lib/auth-redirect";

export function useLoginHref(hash = "") {
  const path = usePathname();
  const query = useSearchParams().toString();
  const destination = path + (query ? "?" + query : "") + hash;

  return authHref("/login", path === "/" ? null : destination);
}
