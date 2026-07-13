import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const session = await requireRole("admin");
  if (!session) return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  const db = getDb();
  const connections = db
    .prepare(
      `SELECT c.id, c.status, c.created_at, c.message,
              iu.name AS investor_name, p.startup_name, fu.name AS founder_name
       FROM connections c
       JOIN users iu ON iu.id = c.investor_id
       JOIN pitches p ON p.id = c.pitch_id
       JOIN users fu ON fu.id = p.founder_id
       ORDER BY c.id DESC`
    )
    .all();
  return NextResponse.json({ connections });
}
