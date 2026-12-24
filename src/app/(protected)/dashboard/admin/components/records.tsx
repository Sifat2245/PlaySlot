import { Menu } from "@base-ui/react/menu";
import { Ellipsis, Eye, Download } from "lucide-react";
import Image from "next/image";
import { money, displayDate } from "@/lib/player";
import type { View, Row, UserUpdate } from "@/types/admin";
import { Badge } from "../../components/common";
import { Avatar } from "../../components/dashboard-shell";

export const headings = {
  users: ["User", "Email", "Role", "Status", "Joined"],
  turfs: [
    "Turf name",
    "Owner",
    "Category",
    "Location",
    "Hourly price",
    "Status",
  ],
  bookings: [
    "Booking ID",
    "Player",
    "Turf",
    "Owner",
    "Date",
    "Amount",
    "Status",
  ],
  payments: [
    "Transaction ID",
    "Player",
    "Turf",
    "Amount",
    "Method",
    "Payment date",
    "Status",
  ],
};

function cells(r: Row, view: View) {
  if ("stats" in r)
    return [
      <span key="user" className="admin-identity">
        <Avatar profile={r} />
        {r.name}
      </span>,
      r.email,
      r.role,
      <Badge key="state" value={r.block ? "Blocked" : "Active"} />,
      displayDate(r.memberSince),
    ];

  if ("image" in r)
    return [
      <span key="turf" className="admin-identity">
        <Image src={r.image} width={46} height={38} alt="" unoptimized />
        <span>
          {r.name}
          {r.suspended && r.confirmedBookings > 0 && (
            <small>Review confirmed bookings ({r.confirmedBookings})</small>
          )}
          {r.review && (
            <small>
              {r.review === "activation"
                ? "Pending approval"
                : "Deactivation requested"}
            </small>
          )}
        </span>
      </span>,
      r.owner.name,
      r.sport,
      r.area,
      money(r.price),
      <Badge key="status" value={r.status} />,
    ];

  return view === "payments"
    ? [
        r.transaction || "#" + r.id,
        r.player.name,
        r.venue,
        money(r.amount),
        r.method || "—",
        r.paidOn ? displayDate(r.paidOn) : "—",
        <Badge key="state" value={r.payment} />,
      ]
    : [
        "#" + r.id,
        r.player.name,
        r.venue,
        r.owner.name,
        displayDate(r.date),
        money(r.amount),
        <Badge key="state" value={r.status} />,
      ];
}

export function receiptLink(transaction: string, scope: "admin" | "owner") {
  return (
    "/api/payments?scope=" +
    scope +
    "&receipt=" +
    encodeURIComponent(transaction)
  );
}

export function canDownload(status: string) {
  return ["Paid", "Refund pending", "Refunded"].includes(status);
}

export default function Records({
  rows,
  scope = "admin",
  view,
  current,
  open,
}: {
  rows: Row[];
  scope?: "admin" | "owner";
  view: View;
  current: string;
  open: (r: Row, action?: UserUpdate["action"]) => void;
}) {
  const labels = headings[view];

  return (
    <table className="dash-table admin-table">
      <thead>
        <tr>
          {[...labels, "Actions"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            {cells(r, view).map((value, i) => (
              <td key={labels[i]} data-label={labels[i]}>
                {i === 0 ? (
                  <button
                    className="admin-open"
                    aria-label={"name" in r ? r.name : undefined}
                    onClick={() => open(r)}
                  >
                    {value}
                  </button>
                ) : (
                  value
                )}
              </td>
            ))}
            <td>
              <div className="admin-row-actions">
                {"stats" in r ? (
                  <Menu.Root>
                    <Menu.Trigger
                      className="dash-icon"
                      aria-label={"Actions for " + r.name}
                    >
                      <Ellipsis size={18} />
                    </Menu.Trigger>
                    <Menu.Portal>
                      <Menu.Positioner className="z-50" align="end">
                        <Menu.Popup className="booking-menu">
                          <Menu.Item onClick={() => open(r)}>
                            View details
                          </Menu.Item>
                          {r.id !== current && (
                            <>
                              <Menu.Item onClick={() => open(r, "role")}>
                                Change role
                              </Menu.Item>
                              <Menu.Item
                                onClick={() =>
                                  open(r, r.block ? "unblock" : "block")
                                }
                              >
                                {r.block ? "Unblock" : "Block"} user
                              </Menu.Item>
                            </>
                          )}
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                ) : (
                  <>
                    {"payment" in r &&
                      view === "payments" &&
                      canDownload(r.payment) && (
                        <a
                          className="dash-icon"
                          href={receiptLink(r.transaction, scope)}
                          download
                          aria-label={"Download receipt " + r.transaction}
                        >
                          <Download size={16} />
                        </a>
                      )}
                    <button
                      className="dash-icon"
                      aria-label={"View " + ("name" in r ? r.name : r.id)}
                      onClick={() => open(r)}
                    >
                      <Eye size={18} />
                    </button>
                  </>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
