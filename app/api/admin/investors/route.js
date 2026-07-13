import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("admin");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const investors = db
    .prepare(
      `SELECT ip.*, u.name, u.email
       FROM investor_profiles ip JOIN users u ON u.id = ip.user_id
       ORDER BY CASE ip.verification_status WHEN 'pending' THEN 0 ELSE 1 END, ip.user_id DESC`
    )
    .all();
  return NextResponse.json({ investors });
}

export async function POST(req) {
  const session = await requireRole("admin");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const { user_id, decision } = await req.json();
  if (!["verified", "rejected"].includes(decision)) {
    return NextResponse.json({ error: "Decision must be verified or rejected." }, { status: 400 });
  }
  const db = getDb();
  db.prepare("UPDATE investor_profiles SET verification_status=? WHERE user_id=?").run(decision, user_id);
  return NextResponse.json({ ok: true });
}
