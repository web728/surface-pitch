"use client";
import { useEffect, useState } from "react";

export default function InvestorVerify() {
  const [form, setForm] = useState({ firm: "", investor_type: "Angel investor", sectors: "", linkedin: "", declaration_accepted: false });
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/investor/verify");
      if (res.status === 401) { window.location.href = "/login"; return; }
      const d = await res.json();
      if (d.profile) setStatus(d.profile.verification_status);
    })();
  }, []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const res = await fetch("/api/investor/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) setStatus("pending");
    else setMsg({ type: "error", text: data.error });
  }

  if (status === "verified") {
    return (
      <main className="container" style={{ paddingBottom: 60 }}>
        <div className="page-head"><h1>You're verified</h1><p>Full access to curated deal flow.</p></div>
        <a href="/investor" className="btn btn-accent">Browse pitches</a>
      </main>
    );
  }
  if (status === "pending") {
    return (
      <main className="container" style={{ paddingBottom: 60 }}>
        <div className="page-head"><h1>Verification submitted</h1></div>
        <div className="notice info" style={{ maxWidth: 560 }}>
          Our team reviews every investor personally — usually within one business day.
          You'll have full browsing access once approved.
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Investor verification</h1>
        <p>Founders trust SurfacePitch because every investor is real. This takes two minutes.</p>
      </div>
      <form className="form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="iv-type">Investor type</label>
          <select id="iv-type" value={form.investor_type}
            onChange={(e) => setForm({ ...form, investor_type: e.target.value })}>
            <option>Angel investor</option>
            <option>Micro VC / Fund</option>
            <option>Family office</option>
            <option>Syndicate lead</option>
            <option>Corporate / Strategic</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="iv-firm">Firm or network (optional)</label>
          <input id="iv-firm" value={form.firm} onChange={(e) => setForm({ ...form, firm: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="iv-sectors">Sectors of interest (optional)</label>
          <input id="iv-sectors" value={form.sectors} placeholder="e.g. FinTech, SaaS"
            onChange={(e) => setForm({ ...form, sectors: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="iv-li">LinkedIn</label>
          <input id="iv-li" value={form.linkedin} placeholder="linkedin.com/in/…"
            onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
          <div className="hint">Used only by our team to verify you. Never shown publicly.</div>
        </div>
        <div className="field" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <input id="iv-decl" type="checkbox" checked={form.declaration_accepted} style={{ width: "auto", marginTop: 4 }}
            onChange={(e) => setForm({ ...form, declaration_accepted: e.target.checked })} />
          <label htmlFor="iv-decl" style={{ fontWeight: 400, fontSize: "0.88rem" }}>
            I confirm I invest my own or my firm's capital at my own discretion, I understand
            SurfacePitch provides discovery only — not investment advice — and I will keep
            founder pitch materials confidential.
          </label>
        </div>
        {msg && <div className={`notice ${msg.type}`}>{msg.text}</div>}
        <button className="btn btn-primary" disabled={busy || !form.declaration_accepted} type="submit">
          {busy ? "Submitting…" : "Submit for verification"}
        </button>
      </form>
    </main>
  );
}
