"use client";
import { useEffect, useState, useCallback } from "react";

function inr(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

export default function Admin() {
  const [tab, setTab] = useState("pitches");
  const [pitches, setPitches] = useState([]);
  const [investors, setInvestors] = useState([]);
  const [connections, setConnections] = useState([]);
  const [review, setReview] = useState({}); // pitch_id -> {rating, feedback}

  const load = useCallback(async () => {
    const [p, i, c] = await Promise.all([
      fetch("/api/admin/pitches"),
      fetch("/api/admin/investors"),
      fetch("/api/admin/connections"),
    ]);
    if (p.status === 401) { window.location.href = "/login"; return; }
    setPitches((await p.json()).pitches || []);
    setInvestors((await i.json()).investors || []);
    setConnections((await c.json()).connections || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function decidePitch(id, decision) {
    const r = review[id] || {};
    if (decision === "rejected" && !r.feedback?.trim()) {
      alert("Add feedback for the founder before rejecting.");
      return;
    }
    const res = await fetch("/api/admin/pitches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pitch_id: id, decision, rating: Number(r.rating) || null, feedback: r.feedback || "" }),
    });
    if (!res.ok) alert((await res.json()).error);
    load();
  }

  async function decideInvestor(user_id, decision) {
    await fetch("/api/admin/investors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id, decision }),
    });
    load();
  }

  const setR = (id, k) => (e) =>
    setReview({ ...review, [id]: { ...(review[id] || {}), [k]: e.target.value } });

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Admin console</h1>
        <p>Curation is the product. Review carefully.</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["pitches", "investors", "connections"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`btn btn-small ${tab === t ? "btn-primary" : "btn-ghost"}`}>
            {t === "pitches" ? `Pitches (${pitches.filter((p) => p.status === "under_review").length} pending)`
              : t === "investors" ? `Investors (${investors.filter((i) => i.verification_status === "pending").length} pending)`
              : `Connections (${connections.length})`}
          </button>
        ))}
      </div>

      {tab === "pitches" && (
        <div className="list">
          {pitches.length === 0 && <p style={{ color: "var(--ink-soft)" }}>No pitches submitted yet.</p>}
          {pitches.map((p) => (
            <div className="card pitch-card" key={p.id}>
              <div className="pitch-top">
                <span className="pitch-name">{p.startup_name}</span>
                <span className={`badge ${p.status === "live" ? "live" : p.status === "rejected" ? "rejected" : "review"}`}>
                  {p.status.replace("_", " ")}
                </span>
              </div>
              <p>{p.one_liner}</p>
              <div className="badges">
                <span className="badge">{p.sector}</span>
                <span className="badge">{p.stage}</span>
                <span className="badge tier">{p.city_tier} · {p.city}</span>
                <span className="badge">Ask {inr(p.ask_amount)}</span>
                <span className="badge">{p.founder_name} · {p.founder_email}</span>
              </div>
              {p.video_url && <p style={{ fontSize: "0.84rem" }}>Video: <a href={p.video_url} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>{p.video_url}</a></p>}
              {p.description && <p style={{ fontSize: "0.88rem" }}><strong>Business:</strong> {p.description}</p>}
              {p.traction && <p style={{ fontSize: "0.88rem" }}><strong>Traction:</strong> {p.traction}</p>}
              {p.team && <p style={{ fontSize: "0.88rem" }}><strong>Team:</strong> {p.team}</p>}

              {p.status === "under_review" && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 6 }}>
                  <input type="number" min="1" max="10" placeholder="Rating 1–10"
                    value={(review[p.id] || {}).rating || ""}
                    onChange={setR(p.id, "rating")}
                    style={{ width: 120, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8 }} />
                  <input placeholder="Feedback to founder"
                    value={(review[p.id] || {}).feedback || ""}
                    onChange={setR(p.id, "feedback")}
                    style={{ flex: 1, minWidth: 200, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8 }} />
                  <button className="btn btn-accent btn-small" onClick={() => decidePitch(p.id, "live")}>Approve → Live</button>
                  <button className="btn btn-ghost btn-small" onClick={() => decidePitch(p.id, "rejected")}>Reject with feedback</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "investors" && (
        <table className="admin">
          <thead>
            <tr><th>Name</th><th>Type / Firm</th><th>LinkedIn</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {investors.map((i) => (
              <tr key={i.user_id}>
                <td>{i.name}<br /><span style={{ color: "var(--ink-soft)" }}>{i.email}</span></td>
                <td>{i.investor_type || "—"}{i.firm ? ` · ${i.firm}` : ""}</td>
                <td>{i.linkedin || "—"}</td>
                <td><span className={`badge ${i.verification_status === "verified" ? "live" : i.verification_status === "pending" ? "review" : ""}`}>{i.verification_status}</span></td>
                <td>
                  {i.verification_status === "pending" && (
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-accent btn-small" onClick={() => decideInvestor(i.user_id, "verified")}>Verify</button>
                      <button className="btn btn-ghost btn-small" onClick={() => decideInvestor(i.user_id, "rejected")}>Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "connections" && (
        <table className="admin">
          <thead>
            <tr><th>Investor</th><th>Startup</th><th>Founder</th><th>Message</th><th>Date</th></tr>
          </thead>
          <tbody>
            {connections.map((c) => (
              <tr key={c.id}>
                <td>{c.investor_name}</td>
                <td>{c.startup_name}</td>
                <td>{c.founder_name}</td>
                <td>{c.message || "—"}</td>
                <td>{new Date(c.created_at + "Z").toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
