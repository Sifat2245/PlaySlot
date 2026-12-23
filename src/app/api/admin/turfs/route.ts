import { NextRequest, NextResponse } from "next/server";
import { findSession, sessionKey } from "@/lib/owner/session";
import { manageCourt } from "@/lib/admin/manage";
export async function POST(req: NextRequest) {
  const store = findSession(req.cookies.get(sessionKey)?.value);
  if (store?.role !== "admin")
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 },
    );
  const body = await req.json().catch(() => null);
  if (!body)
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  try {
    return NextResponse.json(manageCourt(store, body));
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Unable to update turf." },
      { status: 409 },
    );
  }
}
