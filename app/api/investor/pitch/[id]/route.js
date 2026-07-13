import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET(req, { params }) {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const profile = db
    .prepare("SELECT verification_status FROM investor_profiles WHERE user_id = ?")
    .get(session.uid);
  if (profile?.verification_status !== "verified") {
    return NextResponse.json({ error: "unverified" }, { status: 403 });
  }
  const pitch = db
    .prepare("SELECT * FROM pitches WHERE id = ? AND status = 'live'")
    .get(params.id);
  if (!pitch) return NextResponse.json({ error: "Pitch not found." }, { status: 404 });

  db.prepare("INSERT INTO pitch_views (pitch_id, investor_id) VALUES (?,?)").run(pitch.id, session.uid);

  const shortlisted = !!db
    .prepare("SELECT id FROM shortlists WHERE investor_id = ? AND pitch_id = ?")
    .get(session.uid, pitch.id);
  const connection = db
    .prepare("SELECT status FROM connections WHERE investor_id = ? AND pitch_id = ?")
    .get(session.uid, pitch.id);

  // Founder contact stays hidden until a connection exists (privacy by design)
  delete pitch.founder_id;
  return NextResponse.json({ pitch, shortlisted, connection: connection || null });
}
