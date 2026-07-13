import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET(req) {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const profile = db
    .prepare("SELECT verification_status FROM investor_profiles WHERE user_id = ?")
    .get(session.uid);
  if (profile?.verification_status !== "verified") {
    return NextResponse.json({ error: "unverified", status: profile?.verification_status }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const sector = searchParams.get("sector");
  const stage = searchParams.get("stage");
  const tier = searchParams.get("tier");
  const minRating = parseInt(searchParams.get("minRating") || "0", 10);
  const maxAsk = parseInt(searchParams.get("maxAsk") || "0", 10);

  let sql = `SELECT id, startup_name, sector, stage, ask_amount, city, city_tier, one_liner, rating
             FROM pitches WHERE status = 'live'`;
  const params = [];
  if (sector) { sql += " AND sector = ?"; params.push(sector); }
  if (stage) { sql += " AND stage = ?"; params.push(stage); }
  if (tier) { sql += " AND city_tier = ?"; params.push(tier); }
  if (minRating) { sql += " AND rating >= ?"; params.push(minRating); }
  if (maxAsk) { sql += " AND ask_amount <= ?"; params.push(maxAsk); }
  sql += " ORDER BY rating DESC, id DESC";

  const pitches = db.prepare(sql).all(...params);
  const shortlisted = db
    .prepare("SELECT pitch_id FROM shortlists WHERE investor_id = ?")
    .all(session.uid)
    .map((r) => r.pitch_id);
  return NextResponse.json({ pitches, shortlisted });
}
