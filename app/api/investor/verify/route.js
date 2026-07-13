import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const profile = db.prepare("SELECT * FROM investor_profiles WHERE user_id = ?").get(session.uid);
  return NextResponse.json({ profile });
}

export async function POST(req) {
  const session = await requireRole("investor");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const { firm, investor_type, sectors, linkedin, declaration_accepted } = await req.json();
  if (!investor_type || !declaration_accepted) {
    return NextResponse.json(
      { error: "Investor type and the self-declaration are required." },
      { status: 400 }
    );
  }
  const db = getDb();
  db.prepare(
    `UPDATE investor_profiles
     SET firm=?, investor_type=?, sectors=?, linkedin=?, declaration_accepted=1,
         verification_status='pending'
     WHERE user_id=?`
  ).run(firm || "", investor_type, sectors || "", linkedin || "", session.uid);
  return NextResponse.json({ ok: true });
}
