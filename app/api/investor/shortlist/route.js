import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const items = db
    .prepare(
      `SELECT p.id, p.startup_name, p.sector, p.stage, p.ask_amount, p.city, p.city_tier,
              p.one_liner, p.rating, s.created_at AS shortlisted_at
       FROM shortlists s JOIN pitches p ON p.id = s.pitch_id
       WHERE s.investor_id = ? AND p.status = 'live' ORDER BY s.id DESC`
    )
    .all(session.uid);
  return NextResponse.json({ items });
}

export async function POST(req) {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const { pitch_id, action } = await req.json();
  const db = getDb();
  if (action === "remove") {
    db.prepare("DELETE FROM shortlists WHERE investor_id = ? AND pitch_id = ?").run(session.uid, pitch_id);
  } else {
    try {
      db.prepare("INSERT INTO shortlists (investor_id, pitch_id) VALUES (?,?)").run(session.uid, pitch_id);
    } catch { /* already shortlisted */ }
  }
  return NextResponse.json({ ok: true });
}
