import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("founder");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const profile = db.prepare("SELECT * FROM founder_profiles WHERE user_id = ?").get(session.uid);
  const pitch = db
    .prepare("SELECT * FROM pitches WHERE founder_id = ? ORDER BY id DESC LIMIT 1")
    .get(session.uid);
  return NextResponse.json({
    profile: profile
      ? { ...profile, screening: JSON.parse(profile.screening_json || "{}") }
      : null,
    pitch: pitch || null,
  });
}

export async function POST(req) {
  const session = await requireRole("founder");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const body = await req.json();
  const db = getDb();

  if (body.type === "screening") {
    const { phone, city, city_tier, linkedin, screening } = body;
    if (!city || !city_tier) {
      return NextResponse.json({ error: "City and city tier are required." }, { status: 400 });
    }
    db.prepare(
      `UPDATE founder_profiles
       SET phone=?, city=?, city_tier=?, linkedin=?, screening_json=?, screening_complete=1
       WHERE user_id=?`
    ).run(phone || "", city, city_tier, linkedin || "", JSON.stringify(screening || {}), session.uid);
    return NextResponse.json({ ok: true });
  }

  if (body.type === "pitch") {
    const profile = db
      .prepare("SELECT screening_complete, city, city_tier FROM founder_profiles WHERE user_id = ?")
      .get(session.uid);
    if (!profile?.screening_complete) {
      return NextResponse.json(
        { error: "Complete the founder screening questionnaire first." },
        { status: 400 }
      );
    }
    const { startup_name, sector, stage, ask_amount, one_liner, description, traction, team, video_url } = body;
    if (!startup_name || !sector || !stage || !ask_amount || !one_liner) {
      return NextResponse.json({ error: "Fill in all required fields." }, { status: 400 });
    }
    const existing = db
      .prepare("SELECT id FROM pitches WHERE founder_id = ? ORDER BY id DESC LIMIT 1")
      .get(session.uid);
    if (existing) {
      db.prepare(
        `UPDATE pitches SET startup_name=?, sector=?, stage=?, ask_amount=?, one_liner=?,
         description=?, traction=?, team=?, video_url=?, status='under_review', rating=NULL,
         feedback='', updated_at=datetime('now') WHERE id=?`
      ).run(startup_name, sector, stage, ask_amount, one_liner, description || "", traction || "",
        team || "", video_url || "", existing.id);
    } else {
      db.prepare(
        `INSERT INTO pitches (founder_id, startup_name, sector, stage, ask_amount, city, city_tier,
         one_liner, description, traction, team, video_url)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`
      ).run(session.uid, startup_name, sector, stage, ask_amount, profile.city, profile.city_tier,
        one_liner, description || "", traction || "", team || "", video_url || "");
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown request type." }, { status: 400 });
}
