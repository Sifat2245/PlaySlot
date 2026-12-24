"use client";

import { dashboardHome } from "@/lib/dashboard";
import { Menu, X } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import Link from "next/link";
import { useLoginHref } from "@/hooks/use-login-href";
import { Suspense, useState } from "react";
import Action from "./action";
import { useSession } from "@/hooks/api/auth";
import Brand from "./brand";

function GetStarted() {
  const href = useLoginHref();
  return <Action href={href}>Get Started</Action>;
}

export default function Header({ hasSession }: { hasSession: boolean }) {
  const { data: user } = useSession({ enabled: hasSession });
  const segment = useSelectedLayoutSegment();
  const [open, setOpen] = useState(false);

  return (
    <header>
      <Brand />
      <nav
        className={open ? "expanded" : ""}
        id="navigation"
        onClick={() => setOpen(false)}
      >
        {[
          ["Home", "/"],
          ["Turfs", "/turfs"],
          ["Tournaments", "/#tournaments"],
          ["About", "/about"],
          ["Coaches", "/#coaches"],
          ["Blog", "/#blog"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              href === (segment ? "/" + segment : "/") ? "page" : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      {user ? (
        <Action href={dashboardHome[user.role]}>Dashboard</Action>
      ) : (
        <Suspense fallback={<Action href="/login">Get Started</Action>}>
          <GetStarted />
        </Suspense>
      )}
      <button
        className="toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation"
        aria-controls="navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
