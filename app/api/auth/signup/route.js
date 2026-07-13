import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/db";
import { createSession } from "@/lib/auth";

export async function POST(req) {
  const { name, email, password, role } = await req.json();
  if (!name || !email || !password || !["founder", "investor"].includes(role)) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }
  const db = getDb();
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }
  const hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare("INSERT INTO users (email, password_hash, name, role) VALUES (?,?,?,?)")
    .run(email.toLowerCase(), hash, name, role);
  const user = { id: info.lastInsertRowid, name, email: email.toLowerCase(), role };
  if (role === "founder") {
    db.prepare("INSERT INTO founder_profiles (user_id) VALUES (?)").run(user.id);
  } else {
    db.prepare("INSERT INTO investor_profiles (user_id) VALUES (?)").run(user.id);
  }
  await createSession(user);
  return NextResponse.json({ ok: true, role });
}
