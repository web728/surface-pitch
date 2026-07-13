"use client";
import { useEffect, useState } from "react";

const SECTORS = ["FinTech", "HealthTech", "AgriTech", "EdTech", "SaaS", "D2C / Consumer", "Logistics", "DeepTech / AI", "CleanTech", "Other"];
const STAGES = ["Idea", "MVP", "Early revenue", "Growing revenue"];
const TIERS = ["Tier 1", "Tier 2", "Tier 3"];

export default function FounderPitchFlow() {
  const [loaded, setLoaded] = useState(false);
  const [screeningDone, setScreeningDone] = useState(false);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const [screen, setScreen] = useState({
    phone: "", city: "", city_tier: "Tier 2", linkedin: "",
    full_time: "yes", incorporated: "no", why_now: "", biggest_risk: "",
  });
  const [pitch, setPitch] = useState({
    startup_name: "", sector: SECTORS[0], stage: STAGES[1], ask_amount: "",
    one_liner: "", description: "", traction: "", team: "", video_url: "",
  });

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/founder/pitch");
      if (res.status === 401) { window.location.href = "/login"; return; }
      const data = await res.json();
      if (data.profile) {
        setScreeningDone(!!data.profile.screening_complete);
        setScreen((s) => ({
          ...s,
          phone: data.profile.phone || "",
          city: data.profile.city || "",
          city_tier: data.profile.city_tier || "Tier 2",
          linkedin: data.profile.linkedin || "",
          ...(data.profile.screening || {}),
        }));
      }
      if (data.pitch) {
        setPitch({
          startup_name: data.pitch.startup_name, sector: data.pitch.sector,
          stage: data.pitch.stage, ask_amount: String(data.pitch.ask_amount),
          one_liner: data.pitch.one_liner, description: data.pitch.description,
          traction: data.pitch.traction, team: data.pitch.team, video_url: data.pitch.video_url,
        });
      }
      setLoaded(true);
    })();
  }, []);

  const setS = (k) => (e) => setScreen({ ...screen, [k]: e.target.value });
  const setP = (k) => (e) => setPitch({ ...pitch, [k]: e.target.value });

  async function saveScreening(e) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const { phone, city, city_tier, linkedin, ...answers } = screen;
    const res = await fetch("/api/founder/pitch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "screening", phone, city, city_tier, linkedin, screening: answers }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) { setScreeningDone(true); setMsg({ type: "ok", text: "Screening saved. Now submit your pitch below." }); }
    else setMsg({ type: "error", text: data.error });
  }

  async function savePitch(e) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const res = await fetch("/api/founder/pitch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "pitch", ...pitch, ask_amount: parseInt(pitch.ask_amount, 10) || 0 }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) { window.location.href = "/founder"; }
    else setMsg({ type: "error", text: data.error });
  }

  if (!loaded) return <main className="container"><div className="page-head"><p>Loading…</p></div></main>;

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>{screeningDone ? "Your pitch" : "Founder screening"}</h1>
        <p>
          {screeningDone
            ? "Business details plus a 1–2 minute video. Reviewed and rated before going live."
            : "Five minutes of honest answers. This is how we keep deal flow credible for investors."}
        </p>
      </div>

      {msg && <div className={`notice ${msg.type}`} style={{ marginBottom: 16, maxWidth: 560 }}>{msg.text}</div>}

      {!screeningDone && (
        <form className="form" onSubmit={saveScreening}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="sc-city">City</label>
              <input id="sc-city" required value={screen.city} onChange={setS("city")} placeholder="e.g. Indore" />
            </div>
            <div className="field">
              <label htmlFor="sc-tier">City tier</label>
              <select id="sc-tier" value={screen.city_tier} onChange={setS("city_tier")}>
                {TIERS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="sc-phone">Phone (optional)</label>
              <input id="sc-phone" value={screen.phone} onChange={setS("phone")} />
            </div>
            <div className="field">
              <label htmlFor="sc-li">LinkedIn (optional)</label>
              <input id="sc-li" value={screen.linkedin} onChange={setS("linkedin")} placeholder="linkedin.com/in/…" />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="sc-ft">Are you working on this full-time?</label>
              <select id="sc-ft" value={screen.full_time} onChange={setS("full_time")}>
                <option value="yes">Yes, full-time</option>
                <option value="soon">Not yet, but within 3 months</option>
                <option value="no">No, part-time</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="sc-inc">Is the company incorporated?</label>
              <select id="sc-inc" value={screen.incorporated} onChange={setS("incorporated")}>
                <option value="yes">Yes</option>
                <option value="in_progress">In progress</option>
                <option value="no">Not yet</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="sc-why">Why is now the right time for this business?</label>
            <textarea id="sc-why" rows={3} required value={screen.why_now} onChange={setS("why_now")} />
          </div>
          <div className="field">
            <label htmlFor="sc-risk">What is the biggest risk to this business, honestly?</label>
            <textarea id="sc-risk" rows={3} required value={screen.biggest_risk} onChange={setS("biggest_risk")} />
            <div className="hint">Investors respect founders who see their own risks clearly.</div>
          </div>
          <button className="btn btn-primary" disabled={busy} type="submit">
            {busy ? "Saving…" : "Save and continue"}
          </button>
        </form>
      )}

      {screeningDone && (
        <form className="form" onSubmit={savePitch}>
          <div className="field">
            <label htmlFor="p-name">Startup name</label>
            <input id="p-name" required value={pitch.startup_name} onChange={setP("startup_name")} />
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="p-sector">Sector</label>
              <select id="p-sector" value={pitch.sector} onChange={setP("sector")}>
                {SECTORS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="p-stage">Stage</label>
              <select id="p-stage" value={pitch.stage} onChange={setP("stage")}>
                {STAGES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="p-ask">Funding ask (₹)</label>
            <input id="p-ask" type="number" min="100000" required value={pitch.ask_amount}
              onChange={setP("ask_amount")} placeholder="e.g. 6000000 for ₹60 lakh" />
          </div>
          <div className="field">
            <label htmlFor="p-line">One-liner</label>
            <input id="p-line" required maxLength={140} value={pitch.one_liner} onChange={setP("one_liner")}
              placeholder="What you do, for whom, in one sentence" />
          </div>
          <div className="field">
            <label htmlFor="p-video">Video pitch URL</label>
            <input id="p-video" value={pitch.video_url} onChange={setP("video_url")}
              placeholder="YouTube unlisted / Loom / Cloudflare Stream link" />
            <div className="hint">
              1–2 minutes. Cover: problem, solution, traction, team, ask. Production
              quality doesn't matter — clarity does.
            </div>
          </div>
          <div className="field">
            <label htmlFor="p-desc">Business description</label>
            <textarea id="p-desc" rows={4} value={pitch.description} onChange={setP("description")} />
          </div>
          <div className="field">
            <label htmlFor="p-traction">Traction</label>
            <textarea id="p-traction" rows={3} value={pitch.traction} onChange={setP("traction")}
              placeholder="Users, revenue, pilots, LOIs — numbers beat adjectives" />
          </div>
          <div className="field">
            <label htmlFor="p-team">Team</label>
            <textarea id="p-team" rows={3} value={pitch.team} onChange={setP("team")} />
          </div>
          <button className="btn btn-accent" disabled={busy} type="submit">
            {busy ? "Submitting…" : "Submit for review"}
          </button>
        </form>
      )}
    </main>
  );
}
