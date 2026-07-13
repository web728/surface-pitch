# SurfacePitch

Video-first, curated founder-discovery platform. Founders from every tier of Indian city submit screened, rated video pitches; verified investors browse, filter, shortlist, and connect directly. Discovery only — no fund handling, no investment advice, no success fees.

## Quick start

Requires Node.js 22.5 or later (for the built-in `node:sqlite` module — no native build tools needed).

```bash
npm install
npm run seed     # creates demo accounts and sample pitches
npm run dev      # http://localhost:3000
```

Demo accounts (all use password `Demo@1234`):

| Role | Email | What you'll see |
|---|---|---|
| Admin | admin@surfacepitch.com | Review queue, investor verification, connection log |
| Investor (verified) | investor@demo.com | Live curated deal flow with filters |
| Founder | asha@agrolink.demo | A live pitch with rating, feedback, and analytics |

To experience the full journeys, also sign up fresh as a founder (screening → pitch → review) and as an investor (self-declaration → pending → admin verifies → browse).

## What's implemented

The complete MVP loop from the product specification: founder signup, screening questionnaire, pitch submission with video link, manual admin rating (1–10) with written feedback, approve/reject, live curated feed for verified investors with five filters (sector, stage, city tier, minimum rating, maximum ask), per-investor view tracking, shortlists, direct connection requests with messages, founder-side analytics (unique investor views, shortlists, connection requests with investor identity), investor self-declaration and manual verification, public landing page with waitlist capture, role separation enforced at the API level (founders can never access other pitches), and the compliance disclaimer on every page.

## Architecture

Next.js 14 App Router serves both the UI and the API (route handlers under `app/api`). Sessions are JWT cookies (httpOnly) signed with `SESSION_SECRET`. Data lives in SQLite via Node's built-in `node:sqlite` module (zero native build step — works out of the box on Node 22.5+) for zero-config local running; the schema in `lib/db.js` is written to map one-to-one onto PostgreSQL.

```
app/            pages (landing, auth, founder, investor, admin)
app/api/        route handlers (auth, founder, investor, admin, waitlist)
lib/db.js       schema + connection
lib/auth.js     sessions and role guards
scripts/seed.js demo data
```

## Production migration checklist

1. **Database** — replace `lib/db.js` with a PostgreSQL client (pg or Prisma). Table and column names carry over unchanged. Host on Neon, Supabase, or RDS.
2. **Video** — the MVP stores a video URL (unlisted YouTube/Loom works for the first cohort). For launch, integrate Cloudflare Stream: upload via signed direct-creator-upload URLs, play via signed tokens, enable per-investor watermarking. The `video-frame` component and `video_url` column are the only touch points.
3. **Secrets** — set `SESSION_SECRET` (long random string) in the environment. Never ship the dev fallback.
4. **Email** — add transactional email (Resend/SES) for: email verification at signup, "your pitch is live/needs changes," and "an investor requested a connection." The events already exist in the API; add sends at those points.
5. **Payments** — integrate Razorpay subscriptions when you switch on pricing (per the GTM plan, only after deal-flow quality is proven). Gate `investor/pitches` and pitch submission on subscription status.
6. **Hosting** — Vercel (swap SQLite for Postgres first) or a single VM/container (works as-is, including SQLite, for the first hundreds of users).
7. **Hardening** — add rate limiting on auth endpoints, CSRF token on state-changing forms if you move off same-site cookies, and an audit log table for admin actions.
8. **Framework upgrade** — pinned to `next@14.2.35` (the latest patched 14.x release) rather than Next 15/16, because those major versions make `cookies()` and dynamic route `params` async and would touch every route handler and page. None of the still-open advisories in `npm audit` (image optimization, i18n middleware, WebSockets) apply to this app's feature set, but plan the Next 15/16 migration before the codebase grows.

## Deliberate MVP simplifications

One pitch per founder (matches the launch cohort model). Manual rating only — the AI-assisted rating comes after you have training data, exactly as the spec says. Email verification, password reset, and payments are stubbed out for the validation phase. Connection acceptance is implicit (founder sees the request and reaches out); a two-way accept flow with contact reveal is the natural next iteration.
