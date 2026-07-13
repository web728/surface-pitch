"use client";
import { useEffect, useState } from "react";

function inr(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

export default function Shortlist() {
  const [items, setItems] = useState(null);

  async function load() {
    const res = await fetch("/api/investor/shortlist");
    if (res.status === 401) { window.location.href = "/login"; return; }
    const d = await res.json();
    setItems(d.items || []);
  }
  useEffect(() => { load(); }, []);

  async function remove(id) {
    await fetch("/api/investor/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pitch_id: id, action: "remove" }),
    });
    load();
  }

  if (!items) return <main className="container"><div className="page-head"><p>Loading…</p></div></main>;

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Your shortlist</h1>
        <p><a href="/investor" style={{ fontWeight: 600 }}>← Back to discovery</a></p>
      </div>
      {items.length === 0 ? (
        <p style={{ color: "var(--ink-soft)" }}>Nothing shortlisted yet. Star a pitch in discovery and it will appear here.</p>
      ) : (
        <div className="list">
          {items.map((p) => (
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
              <div style={{ display: "flex", gap: 8 }}>
                <a href={`/investor/pitch/${p.id}`} className="btn btn-primary btn-small">View pitch</a>
                <button className="btn btn-ghost btn-small" onClick={() => remove(p.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
