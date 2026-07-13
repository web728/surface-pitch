import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(req) {
  const { email, role } = await req.json();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const db = getDb();
  try {
    db.prepare("INSERT INTO waitlist (email, role) VALUES (?,?)").run(email.toLowerCase(), role || "");
  } catch {
    // duplicate email — treat as success
  }
  return NextResponse.json({ ok: true });
}
