"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function SignupForm() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "investor" ? "investor" : "founder";
  const [form, setForm] = useState({ name: "", email: "", password: "", role: initialRole });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(null);
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) {
      window.location.href = data.role === "founder" ? "/founder" : "/investor/verify";
    } else setError(data.error);
  }

  return (
    <main className="container">
      <div className="page-head">
        <h1>Create your account</h1>
        <p>Founder and investor accounts are completely separate.</p>
      </div>
      <form className="form" onSubmit={submit} style={{ paddingBottom: 60 }}>
        <div className="field">
          <label htmlFor="su-role">I am joining as a</label>
          <select id="su-role" value={form.role} onChange={set("role")}>
            <option value="founder">Founder — I want to pitch</option>
            <option value="investor">Investor — I want to discover founders</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="su-name">Full name</label>
          <input id="su-name" required value={form.name} onChange={set("name")} />
        </div>
        <div className="field">
          <label htmlFor="su-email">Email</label>
          <input id="su-email" type="email" required value={form.email} onChange={set("email")} />
        </div>
        <div className="field">
          <label htmlFor="su-pass">Password</label>
          <input id="su-pass" type="password" required minLength={8} value={form.password} onChange={set("password")} />
          <div className="hint">At least 8 characters.</div>
        </div>
        {error && <div className="notice error">{error}</div>}
        <button className="btn btn-primary" disabled={busy} type="submit">
          {busy ? "Creating account…" : "Create account"}
        </button>
        <p style={{ fontSize: "0.88rem", color: "var(--ink-soft)" }}>
          Already have an account? <a href="/login" style={{ fontWeight: 600 }}>Log in</a>
        </p>
      </form>
    </main>
  );
}
