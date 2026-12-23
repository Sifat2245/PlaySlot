import { NextRequest, NextResponse } from "next/server";
import { findSession, sessionKey } from "@/lib/owner/session";

export async function POST(request: NextRequest) {
  const store = findSession(request.cookies.get(sessionKey)?.value);
  if (store?.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  const body = await request.json().catch(() => null);
  if (
    typeof body?.id !== "string" ||
    (body.action !== "activate" && body.action !== "deactivate")
  )
    return NextResponse.json({ error: "Invalid decision." }, { status: 400 });
  const turf = store.turfs.find((t) => !t.deleted && t.id === body.id);
  if (!turf)
    return NextResponse.json({ error: "Turf not found." }, { status: 404 });
  const active = body.action === "activate";
  if (turf.active === active)
    return NextResponse.json(
      { error: "Status already changed. Refresh the list." },
      { status: 409 },
    );
  turf.active = active;
  delete turf.review;
  return NextResponse.json({ ok: true });
}
