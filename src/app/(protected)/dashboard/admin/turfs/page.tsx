import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findSession, sessionKey } from "@/lib/owner/session";
import ReviewList from "./components/review-list";
export const metadata = { title: "Turf approvals" };
export default async function Page() {
  const store = findSession((await cookies()).get(sessionKey)?.value);
  if (store?.role !== "admin") redirect("/login");
  const turfs = store.turfs
    .filter((t) => !t.deleted)
    .sort((a, b) => Number(!!b.review) - Number(!!a.review));
  return <ReviewList turfs={turfs} />;
}
