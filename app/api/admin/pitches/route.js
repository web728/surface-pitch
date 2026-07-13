import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("admin");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const pitches = db
    .prepare(
      `SELECT p.*, u.name AS founder_name, u.email AS founder_email
       FROM pitches p JOIN users u ON u.id = p.founder_id
       ORDER BY CASE p.status WHEN 'under_review' THEN 0 ELSE 1 END, p.id DESC`
    )
    .all();
  return NextResponse.json({ pitches });
}

export async function POST(req) {
  const session = await requireRole("admin");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const { pitch_id, decision, rating, feedback } = await req.json();
  if (!["live", "rejected"].includes(decision)) {
    return NextResponse.json({ error: "Decision must be approve (live) or reject." }, { status: 400 });
  }
  if (decision === "live" && (!rating || rating < 1 || rating > 10)) {
    return NextResponse.json({ error: "A rating from 1 to 10 is required to approve." }, { status: 400 });
  }
  if (decision === "rejected" && !feedback?.trim()) {
    return NextResponse.json({ error: "Feedback is required to reject a pitch." }, { status: 400 });
  }
  const db = getDb();
  db.prepare(
    "UPDATE pitches SET status=?, rating=?, feedback=?, updated_at=datetime('now') WHERE id=?"
  ).run(decision, rating || null, feedback || "", pitch_id);
  return NextResponse.json({ ok: true });
}
