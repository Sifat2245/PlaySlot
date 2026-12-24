"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { authHref } from "@/lib/auth-redirect";

type Props = { href: "/login" | "/signup"; children: React.ReactNode };

function ReturnLink({ href, children }: Props) {
  const params = useSearchParams();
  return <Link href={authHref(href, params.get("returnTo"))}>{children}</Link>;
}

export default function AuthLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <ReturnLink {...props} />
    </Suspense>
  );
}
