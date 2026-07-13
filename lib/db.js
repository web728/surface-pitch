import { DatabaseSync } from "node:sqlite";
import path from "path";

// SQLite (Node's built-in node:sqlite, no native build step) for MVP/demo.
// Every table maps 1:1 to the production PostgreSQL schema (see README >
// Production migration). Swap this module for a pg client without touching
// route handlers.

let db;

export function getDb() {
  if (!db) {
    db = new DatabaseSync(path.join(process.cwd(), "surfacepitch.db"));
    db.exec("PRAGMA journal_mode = WAL");
    init(db);
  }
  return db;
}

function init(db) {
  db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('founder','investor','admin')),
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS founder_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id),
    phone TEXT DEFAULT '',
    city TEXT DEFAULT '',
    city_tier TEXT DEFAULT '',
    linkedin TEXT DEFAULT '',
    screening_json TEXT DEFAULT '{}',
    screening_complete INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS investor_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id),
    firm TEXT DEFAULT '',
    investor_type TEXT DEFAULT '',
    sectors TEXT DEFAULT '',
    linkedin TEXT DEFAULT '',
    declaration_accepted INTEGER DEFAULT 0,
    verification_status TEXT DEFAULT 'unsubmitted'
      CHECK (verification_status IN ('unsubmitted','pending','verified','rejected'))
  );

  CREATE TABLE IF NOT EXISTS pitches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    founder_id INTEGER NOT NULL REFERENCES users(id),
    startup_name TEXT NOT NULL,
    sector TEXT NOT NULL,
    stage TEXT NOT NULL,
    ask_amount INTEGER NOT NULL,
    city TEXT NOT NULL,
    city_tier TEXT NOT NULL,
    one_liner TEXT NOT NULL,
    description TEXT DEFAULT '',
    traction TEXT DEFAULT '',
    team TEXT DEFAULT '',
    video_url TEXT DEFAULT '',
    status TEXT DEFAULT 'under_review'
      CHECK (status IN ('under_review','live','rejected')),
    rating INTEGER,
    feedback TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS pitch_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pitch_id INTEGER NOT NULL REFERENCES pitches(id),
    investor_id INTEGER NOT NULL REFERENCES users(id),
    viewed_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS shortlists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    investor_id INTEGER NOT NULL REFERENCES users(id),
    pitch_id INTEGER NOT NULL REFERENCES pitches(id),
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE (investor_id, pitch_id)
  );

  CREATE TABLE IF NOT EXISTS connections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    investor_id INTEGER NOT NULL REFERENCES users(id),
    pitch_id INTEGER NOT NULL REFERENCES pitches(id),
    message TEXT DEFAULT '',
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending','accepted')),
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE (investor_id, pitch_id)
  );

  CREATE TABLE IF NOT EXISTS waitlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now'))
  );
  `);
}
