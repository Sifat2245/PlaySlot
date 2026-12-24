import type { AccessEntry } from "@/types/admin";

const dateTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Dhaka",
});

export default function AccessHistory({ entries }: { entries: AccessEntry[] }) {
  if (!entries.length) return null;

  return (
    <section>
      <h2>Recent access changes</h2>
      <ol className="divide-y divide-slate-200 text-sm">
        {entries.map((entry) => (
          <li key={entry.id} className="space-y-1 py-3 wrap-anywhere">
            <strong>
              {entry.action === "ROLE_CHANGED"
                ? `${entry.previousRole} → ${entry.newRole}`
                : entry.action === "BLOCKED"
                  ? "Blocked"
                  : "Unblocked"}
            </strong>
            <p className="dash-help">
              {entry.adminName} ·{" "}
              <time dateTime={entry.createdAt}>
                {dateTime.format(new Date(entry.createdAt))} Dhaka time
              </time>
            </p>
            {entry.reason && <p>{entry.reason}</p>}
            {entry.notes && <p className="dash-help">{entry.notes}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
