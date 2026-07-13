"use client";
import { useEffect, useState } from "react";

const STATUS_BADGE = {
  live: ["live", "Live for investors"],
  under_review: ["review", "Under review"],
  rejected: ["rejected", "Needs changes"],
};

export default function FounderDashboard() {
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/founder/pitch");
      if (res.status === 401) { window.location.href = "/login"; return; }
      setData(await res.json());
      const s = await fetch("/api/founder/stats");
      if (s.ok) setStats(await s.json());
    })();
  }, []);

  if (!data) return <main className="container"><div className="page-head"><p>Loading…</p></div></main>;

  const { profile, pitch } = data;
  const badge = pitch ? STATUS_BADGE[pitch.status] : null;

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Founder dashboard</h1>
        <p>Your pitch, your rating, and the investors watching.</p>
      </div>

      {!profile?.screening_complete && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Step 1 — Founder screening</h3>
          <p style={{ marginBottom: 12 }}>
            Complete the screening questionnaire so we can verify readiness and place
            your pitch in the right investor filters.
          </p>
          <a href="/founder/pitch" className="btn btn-accent btn-small">Start screening</a>
        </div>
      )}

      {profile?.screening_complete && !pitch && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Step 2 — Submit your pitch</h3>
          <p style={{ marginBottom: 12 }}>
            Screening complete. Now add your business details and 1–2 minute video pitch.
          </p>
          <a href="/founder/pitch" className="btn btn-accent btn-small">Submit pitch</a>
        </div>
      )}

      {pitch && (
        <div className="card pitch-card" style={{ marginBottom: 16 }}>
          <div className="pitch-top">
            <span className="pitch-name">{pitch.startup_name}</span>
            <span className={`badge ${badge[0]}`}>{badge[1]}</span>
          </div>
          <p>{pitch.one_liner}</p>
          <div className="badges">
            <span className="badge">{pitch.sector}</span>
            <span className="badge">{pitch.stage}</span>
            <span className="badge tier">{pitch.city_tier} · {pitch.city}</span>
            <span className="badge">Ask ₹{Number(pitch.ask_amount).toLocaleString("en-IN")}</span>
          </div>
          {pitch.rating != null && (
            <div className="rating-meter">
              <div className="bar"><div className="fill" style={{ width: `${pitch.rating * 10}%` }} /></div>
              <span className="num">{pitch.rating}/10</span>
            </div>
          )}
          {pitch.feedback && (
            <div className="notice info"><strong>Reviewer feedback:</strong> {pitch.feedback}</div>
          )}
          <div>
            <a href="/founder/pitch" className="btn btn-ghost btn-small">
              {pitch.status === "rejected" ? "Revise and resubmit" : "Edit pitch"}
            </a>
            {pitch.status !== "live" && (
              <span className="hint" style={{ marginLeft: 10, fontSize: "0.78rem", color: "var(--ink-soft)" }}>
                Editing sends your pitch back for review.
              </span>
            )}
          </div>
        </div>
      )}

      {pitch && stats && (
        <>
          <div className="stat-row">
            <div className="stat"><div className="n">{stats.views}</div><div className="l">Investors viewed</div></div>
            <div className="stat"><div className="n">{stats.shortlists}</div><div className="l">Shortlists</div></div>
            <div className="stat"><div className="n">{stats.connections.length}</div><div className="l">Connection requests</div></div>
          </div>

          <h2 style={{ fontSize: "1.3rem", margin: "8px 0 12px" }}>Investor interest</h2>
          {stats.connections.length === 0 ? (
            <p style={{ color: "var(--ink-soft)" }}>
              No connection requests yet. They'll appear here the moment a verified investor wants to talk.
            </p>
          ) : (
            <div className="list">
              {stats.connections.map((c) => (
                <div className="card" key={c.id}>
                  <h3>{c.investor_name}{c.firm ? ` · ${c.firm}` : ""}</h3>
                  <p>{c.investor_type || "Investor"} · {new Date(c.created_at + "Z").toLocaleDateString("en-IN")}</p>
                  {c.message && <p style={{ marginTop: 8 }}>&ldquo;{c.message}&rdquo;</p>}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
