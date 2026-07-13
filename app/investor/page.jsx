"use client";
import { useEffect, useState, useCallback } from "react";

const SECTORS = ["FinTech", "HealthTech", "AgriTech", "EdTech", "SaaS", "D2C / Consumer", "Logistics", "DeepTech / AI", "CleanTech", "Other"];
const STAGES = ["Idea", "MVP", "Early revenue", "Growing revenue"];

function inr(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export default function InvestorBrowse() {
  const [state, setState] = useState({ loading: true, unverified: false, status: null, pitches: [], shortlisted: [] });
  const [f, setF] = useState({ sector: "", stage: "", tier: "", minRating: "", maxAsk: "" });

  const load = useCallback(async () => {
    const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
    const res = await fetch("/api/investor/pitches?" + qs);
    if (res.status === 401) { window.location.href = "/login"; return; }
    if (res.status === 403) {
      const d = await res.json();
      setState({ loading: false, unverified: true, status: d.status, pitches: [], shortlisted: [] });
      return;
    }
    const data = await res.json();
    setState({ loading: false, unverified: false, status: null, pitches: data.pitches, shortlisted: data.shortlisted });
  }, [f]);

  useEffect(() => { load(); }, [load]);

  async function toggleShortlist(id, isOn) {
    await fetch("/api/investor/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pitch_id: id, action: isOn ? "remove" : "add" }),
    });
    load();
  }

  if (state.loading) return <main className="container"><div className="page-head"><p>Loading…</p></div></main>;

  if (state.unverified) {
    return (
      <main className="container" style={{ paddingBottom: 60 }}>
        <div className="page-head">
          <h1>Verification needed</h1>
          <p>Curated deal flow is available to verified investors only.</p>
        </div>
        {state.status === "pending" ? (
          <div className="notice info" style={{ maxWidth: 560 }}>
            Your verification is under review. You'll get access as soon as our team approves it —
            usually within one business day.
          </div>
        ) : (
          <a href="/investor/verify" className="btn btn-accent">Complete verification</a>
        )}
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Discover founders</h1>
        <p>Screened, rated pitches from every tier of city in India. <a href="/investor/shortlist" style={{ fontWeight: 600 }}>Your shortlist →</a></p>
      </div>

      <div className="filters">
        <select value={f.sector} onChange={(e) => setF({ ...f, sector: e.target.value })} aria-label="Sector">
          <option value="">All sectors</option>
          {SECTORS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={f.stage} onChange={(e) => setF({ ...f, stage: e.target.value })} aria-label="Stage">
          <option value="">All stages</option>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={f.tier} onChange={(e) => setF({ ...f, tier: e.target.value })} aria-label="City tier">
          <option value="">All city tiers</option>
          <option>Tier 1</option><option>Tier 2</option><option>Tier 3</option>
        </select>
        <select value={f.minRating} onChange={(e) => setF({ ...f, minRating: e.target.value })} aria-label="Minimum rating">
          <option value="">Any rating</option>
          <option value="7">Rating 7+</option>
          <option value="8">Rating 8+</option>
          <option value="9">Rating 9+</option>
        </select>
        <select value={f.maxAsk} onChange={(e) => setF({ ...f, maxAsk: e.target.value })} aria-label="Maximum ask">
          <option value="">Any ask</option>
          <option value="2500000">Up to ₹25L</option>
          <option value="5000000">Up to ₹50L</option>
          <option value="10000000">Up to ₹1Cr</option>
          <option value="25000000">Up to ₹2.5Cr</option>
        </select>
      </div>

      {state.pitches.length === 0 ? (
        <p style={{ color: "var(--ink-soft)" }}>No live pitches match these filters yet. Widen a filter or check back soon.</p>
      ) : (
        <div className="list">
          {state.pitches.map((p) => {
            const isOn = state.shortlisted.includes(p.id);
            return (
              <div className="card pitch-card" key={p.id}>
                <div className="pitch-top">
                  <a href={`/investor/pitch/${p.id}`} className="pitch-name">{p.startup_name}</a>
                  <span className="badge tier">{p.city_tier} · {p.city}</span>
                </div>
                <p>{p.one_liner}</p>
                <div className="badges">
                  <span className="badge">{p.sector}</span>
                  <span className="badge">{p.stage}</span>
                  <span className="badge">Ask {inr(p.ask_amount)}</span>
                </div>
                <div className="rating-meter">
                  <div className="bar"><div className="fill" style={{ width: `${(p.rating || 0) * 10}%` }} /></div>
                  <span className="num">{p.rating}/10</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <a href={`/investor/pitch/${p.id}`} className="btn btn-primary btn-small">View pitch</a>
                  <button className="btn btn-ghost btn-small" onClick={() => toggleShortlist(p.id, isOn)}>
                    {isOn ? "★ Shortlisted" : "☆ Shortlist"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
