"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";

function inr(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

function embedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url.startsWith("http") ? url : "https://" + url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v"))
      return "https://www.youtube.com/embed/" + u.searchParams.get("v");
    if (u.hostname === "youtu.be")
      return "https://www.youtube.com/embed" + u.pathname;
    if (u.hostname.includes("loom.com"))
      return url.replace("/share/", "/embed/");
    return url;
  } catch { return null; }
}

export default function PitchDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [showConnect, setShowConnect] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch(`/api/investor/pitch/${id}`);
    if (res.status === 401) { window.location.href = "/login"; return; }
    if (!res.ok) { setError((await res.json()).error); return; }
    setData(await res.json());
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function toggleShortlist() {
    await fetch("/api/investor/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pitch_id: Number(id), action: data.shortlisted ? "remove" : "add" }),
    });
    load();
  }

  async function connect(e) {
    e.preventDefault();
    const res = await fetch("/api/investor/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pitch_id: Number(id), message }),
    });
    if (res.ok) { setShowConnect(false); load(); }
  }

  if (error) return <main className="container"><div className="page-head"><p>{error}</p></div></main>;
  if (!data) return <main className="container"><div className="page-head"><p>Loading…</p></div></main>;

  const { pitch, shortlisted, connection } = data;
  const video = embedUrl(pitch.video_url);

  return (
    <main className="container" style={{ paddingBottom: 60, maxWidth: 760 }}>
      <div className="page-head">
        <a href="/investor" style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>← Back to discovery</a>
        <h1 style={{ marginTop: 8 }}>{pitch.startup_name}</h1>
        <p>{pitch.one_liner}</p>
      </div>

      <div className="video-frame" style={{ marginBottom: 16 }}>
        {video ? <iframe src={video} title="Video pitch" allowFullScreen /> : <span>Video pitch coming soon</span>}
        <span className="watermark">SurfacePitch · confidential</span>
      </div>

      <div className="badges" style={{ marginBottom: 12 }}>
        <span className="badge">{pitch.sector}</span>
        <span className="badge">{pitch.stage}</span>
        <span className="badge tier">{pitch.city_tier} · {pitch.city}</span>
        <span className="badge">Ask {inr(pitch.ask_amount)}</span>
      </div>

      <div className="rating-meter" style={{ maxWidth: 300, marginBottom: 20 }}>
        <div className="bar"><div className="fill" style={{ width: `${(pitch.rating || 0) * 10}%` }} /></div>
        <span className="num">{pitch.rating}/10</span>
      </div>

      {pitch.description && (
        <div className="card" style={{ marginBottom: 12 }}><h3>Business</h3><p>{pitch.description}</p></div>
      )}
      {pitch.traction && (
        <div className="card" style={{ marginBottom: 12 }}><h3>Traction</h3><p>{pitch.traction}</p></div>
      )}
      {pitch.team && (
        <div className="card" style={{ marginBottom: 20 }}><h3>Team</h3><p>{pitch.team}</p></div>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn btn-ghost" onClick={toggleShortlist}>
          {shortlisted ? "★ Shortlisted" : "☆ Shortlist"}
        </button>
        {connection ? (
          <span className="notice info">Connection requested — the founder has been notified.</span>
        ) : (
          <button className="btn btn-accent" onClick={() => setShowConnect(true)}>Request connection</button>
        )}
      </div>

      {showConnect && !connection && (
        <form className="form" onSubmit={connect} style={{ marginTop: 18 }}>
          <div className="field">
            <label htmlFor="cn-msg">Message to the founder</label>
            <textarea id="cn-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="What caught your eye, and what you'd like to discuss" />
          </div>
          <button className="btn btn-primary" type="submit">Send connection request</button>
        </form>
      )}
    </main>
  );
}
