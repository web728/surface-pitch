import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function POST(req) {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const { pitch_id, message } = await req.json();
  const db = getDb();
  const pitch = db.prepare("SELECT id FROM pitches WHERE id = ? AND status = 'live'").get(pitch_id);
  if (!pitch) return NextResponse.json({ error: "Pitch not found." }, { status: 404 });
  try {
    db.prepare("INSERT INTO connections (investor_id, pitch_id, message) VALUES (?,?,?)")
      .run(session.uid, pitch_id, message || "");
  } catch {
    return NextResponse.json({ error: "You have already requested a connection." }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}
