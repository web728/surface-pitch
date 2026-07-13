/* Seeds the database with an admin account and realistic demo data.
   Run: npm run seed  (after npm install) */
const { DatabaseSync } = require("node:sqlite");
const bcrypt = require("bcryptjs");
const path = require("path");

const db = new DatabaseSync(path.join(process.cwd(), "surfacepitch.db"));
db.exec("PRAGMA journal_mode = WAL");

// Ensure schema exists (mirror of lib/db.js)
db.exec(`
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, name TEXT NOT NULL, role TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS founder_profiles (user_id INTEGER PRIMARY KEY, phone TEXT DEFAULT '', city TEXT DEFAULT '', city_tier TEXT DEFAULT '', linkedin TEXT DEFAULT '', screening_json TEXT DEFAULT '{}', screening_complete INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS investor_profiles (user_id INTEGER PRIMARY KEY, firm TEXT DEFAULT '', investor_type TEXT DEFAULT '', sectors TEXT DEFAULT '', linkedin TEXT DEFAULT '', declaration_accepted INTEGER DEFAULT 0, verification_status TEXT DEFAULT 'unsubmitted');
CREATE TABLE IF NOT EXISTS pitches (id INTEGER PRIMARY KEY AUTOINCREMENT, founder_id INTEGER NOT NULL, startup_name TEXT NOT NULL, sector TEXT NOT NULL, stage TEXT NOT NULL, ask_amount INTEGER NOT NULL, city TEXT NOT NULL, city_tier TEXT NOT NULL, one_liner TEXT NOT NULL, description TEXT DEFAULT '', traction TEXT DEFAULT '', team TEXT DEFAULT '', video_url TEXT DEFAULT '', status TEXT DEFAULT 'under_review', rating INTEGER, feedback TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS pitch_views (id INTEGER PRIMARY KEY AUTOINCREMENT, pitch_id INTEGER NOT NULL, investor_id INTEGER NOT NULL, viewed_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS shortlists (id INTEGER PRIMARY KEY AUTOINCREMENT, investor_id INTEGER NOT NULL, pitch_id INTEGER NOT NULL, created_at TEXT DEFAULT (datetime('now')), UNIQUE (investor_id, pitch_id));
CREATE TABLE IF NOT EXISTS connections (id INTEGER PRIMARY KEY AUTOINCREMENT, investor_id INTEGER NOT NULL, pitch_id INTEGER NOT NULL, message TEXT DEFAULT '', status TEXT DEFAULT 'pending', created_at TEXT DEFAULT (datetime('now')), UNIQUE (investor_id, pitch_id));
CREATE TABLE IF NOT EXISTS waitlist (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, role TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')));
`);

const hash = bcrypt.hashSync("Demo@1234", 10);

function user(email, name, role) {
  const existing = db.prepare("SELECT id FROM users WHERE email=?").get(email);
  if (existing) return existing.id;
  return db.prepare("INSERT INTO users (email,password_hash,name,role) VALUES (?,?,?,?)")
    .run(email, hash, name, role).lastInsertRowid;
}

// Admin
user("admin@surfacepitch.com", "SurfacePitch Team", "admin");

// Founders + pitches
const founders = [
  { email: "asha@agrolink.demo", name: "Asha Deshmukh", city: "Nagpur", tier: "Tier 2",
    pitch: { startup_name: "AgroLink", sector: "AgriTech", stage: "Early revenue", ask: 6000000,
      one_liner: "Direct farm-to-kirana supply chain that cuts vegetable wastage by 30%.",
      description: "AgroLink aggregates produce from 400+ smallholder farmers around Nagpur and delivers directly to kirana stores within 12 hours of harvest, replacing three layers of middlemen.",
      traction: "₹8.5L monthly GMV, 62 kirana stores live, 14% month-on-month growth for 6 months.",
      team: "Asha (ex-ITC agri sourcing, 8 yrs) and Ravi (logistics ops, ex-Delhivery).",
      video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", rating: 8,
      feedback: "Strong traction narrative. Tighten the unit-economics slide in the video." } },
  { email: "farhan@payvriddhi.demo", name: "Farhan Kutty", city: "Kochi", tier: "Tier 3",
    pitch: { startup_name: "PayVriddhi", sector: "FinTech", stage: "Growing revenue", ask: 12000000,
      one_liner: "UPI-native invoice financing for micro-exporters in coastal Kerala.",
      description: "PayVriddhi gives seafood and spice micro-exporters 80% invoice advances within 24 hours, using GST and shipping-bill data for underwriting.",
      traction: "₹2.1Cr disbursed, 0.8% NPA, 140 active exporters, NBFC partnership signed.",
      team: "Farhan (ex-Federal Bank trade finance) with 2 engineers from CUSAT.",
      video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", rating: 9,
      feedback: "Excellent clarity on underwriting moat." } },
  { email: "meera@caresetu.demo", name: "Meera Joshi", city: "Indore", tier: "Tier 2",
    pitch: { startup_name: "CareSetu", sector: "HealthTech", stage: "MVP", ask: 4500000,
      one_liner: "WhatsApp-first chronic-care follow-up for Tier 2 hospitals.",
      description: "CareSetu automates post-discharge follow-ups for diabetes and cardiac patients via vernacular WhatsApp flows, reducing readmissions.",
      traction: "2 hospital pilots (350 patients), 71% weekly patient response rate.",
      team: "Meera (MBBS, hospital operations) and Ankit (ex-Practo engineer).",
      video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", rating: 7,
      feedback: "Pilot data is promising; clarify the paying customer (hospital vs patient) earlier." } },
];

for (const f of founders) {
  const uid = user(f.email, f.name, "founder");
  db.prepare("INSERT OR IGNORE INTO founder_profiles (user_id, city, city_tier, screening_json, screening_complete) VALUES (?,?,?,?,1)")
    .run(uid, f.city, f.tier, JSON.stringify({ full_time: "yes", incorporated: "yes" }));
  const existing = db.prepare("SELECT id FROM pitches WHERE founder_id=?").get(uid);
  if (!existing) {
    db.prepare(`INSERT INTO pitches (founder_id, startup_name, sector, stage, ask_amount, city, city_tier, one_liner, description, traction, team, video_url, status, rating, feedback)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'live',?,?)`)
      .run(uid, f.pitch.startup_name, f.pitch.sector, f.pitch.stage, f.pitch.ask, f.city, f.tier,
        f.pitch.one_liner, f.pitch.description, f.pitch.traction, f.pitch.team, f.pitch.video,
        f.pitch.rating, f.pitch.feedback);
  }
}

// Verified demo investor
const inv = user("investor@demo.com", "Priya Nair", "investor");
db.prepare("INSERT OR IGNORE INTO investor_profiles (user_id, firm, investor_type, sectors, declaration_accepted, verification_status) VALUES (?,?,?,?,1,'verified')")
  .run(inv, "Nair Family Office", "Angel investor", "FinTech, AgriTech");

console.log("Seeded.");
console.log("Admin:    admin@surfacepitch.com / Demo@1234");
console.log("Investor: investor@demo.com / Demo@1234");
console.log("Founder:  asha@agrolink.demo / Demo@1234");
