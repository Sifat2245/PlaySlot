import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { displayDate, money } from "@/lib/player";
import type { Analytics } from "@/types/admin";
import { Badge } from "../../components/common";
import { Avatar } from "../../components/dashboard-shell";

function Panel({
  title,
  page,
  children,
}: {
  title: string;
  page: string;
  children: React.ReactNode;
}) {
  return (
    <section className="dash-box admin-recent">
      <div className="admin-inline">
        <h2>{title}</h2>
        <Link href={"/dashboard/admin/" + page}>
          View all <ArrowUpRight size={15} />
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function Recent({ data: d }: { data: Analytics }) {
  return (
    <div className="admin-recents">
      <Panel title="Recent bookings" page="bookings">
        {d.bookings.map((b) => (
          <Link key={b.id} href={"/dashboard/admin/bookings?q=" + b.id}>
            <span>
              #{b.id}
              <small>{b.player.name}</small>
            </span>
            <span>
              {b.venue}
              <small>{money(b.amount)}</small>
            </span>
            <Badge value={b.status} />
          </Link>
        ))}
      </Panel>
      <Panel title="Recently registered users" page="users">
        {d.users.map((u) => (
          <Link
            key={u.id}
            href={"/dashboard/admin/users?q=" + encodeURIComponent(u.email)}
          >
            <Avatar profile={u} />
            <span>
              {u.name}
              <small>{u.role}</small>
            </span>
            <small>{displayDate(u.memberSince)}</small>
          </Link>
        ))}
      </Panel>
      <Panel title="Recent transactions" page="payments">
        {d.payments.map((b) => (
          <Link
            key={b.id}
            href={"/dashboard/admin/payments?q=" + b.transaction}
          >
            <span>
              {b.transaction}
              <small>{b.player.name}</small>
            </span>
            <span>{money(b.amount)}</span>
            <Badge value={b.payment} />
          </Link>
        ))}
      </Panel>
      <Panel title="Top performing turfs" page="turfs">
        {d.turfs.map((t) => (
          <Link
            key={t.id}
            href={"/dashboard/admin/turfs?q=" + encodeURIComponent(t.name)}
          >
            <Image width={46} height={38} alt="" src={t.image} unoptimized />
            <span>
              {t.name}
              <small>{t.bookings} bookings</small>
            </span>
            <strong>{money(t.volume)}</strong>
          </Link>
        ))}
      </Panel>
    </div>
  );
}
