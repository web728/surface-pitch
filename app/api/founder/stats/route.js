import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("founder");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const pitch = db
    .prepare("SELECT id FROM pitches WHERE founder_id = ? ORDER BY id DESC LIMIT 1")
    .get(session.uid);
  if (!pitch) return NextResponse.json({ views: 0, shortlists: 0, connections: [] });
  const views = db
    .prepare("SELECT COUNT(DISTINCT investor_id) AS n FROM pitch_views WHERE pitch_id = ?")
    .get(pitch.id).n;
  const shortlists = db
    .prepare("SELECT COUNT(*) AS n FROM shortlists WHERE pitch_id = ?")
    .get(pitch.id).n;
  const connections = db
    .prepare(
      `SELECT c.id, c.message, c.status, c.created_at, u.name AS investor_name,
              ip.firm, ip.investor_type
       FROM connections c
       JOIN users u ON u.id = c.investor_id
       LEFT JOIN investor_profiles ip ON ip.user_id = c.investor_id
       WHERE c.pitch_id = ? ORDER BY c.id DESC`
    )
    .all(pitch.id);
  return NextResponse.json({ views, shortlists, connections });
}
