import { isAxiosError } from "axios";
import { authError } from "@/services/auth.service";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useOwner } from "./owner-provider";

export function Heading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="dash-heading owner-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="dash-actions">{children}</div>
    </div>
  );
}

export function NewTurf() {
  return (
    <Link className="dash-button" href="/dashboard/owner/turfs/create">
      <Plus size={18} />
      Add new turf
    </Link>
  );
}

export function TurfSelect({
  value,
  onChange,
  all = false,
}: {
  value: string;
  onChange: (id: string) => void;
  all?: boolean;
}) {
  const { turfs } = useOwner();

  return (
    <label>
      Turf
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {all && <option value="">All turfs</option>}
        {turfs.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Problem({ error }: { error: Error | null }) {
  return error ? (
    <p role="alert">{isAxiosError(error) ? authError(error) : error.message}</p>
  ) : null;
}
