"use client";
import { useState } from "react";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) {
      window.location.href =
        data.role === "founder" ? "/founder" : data.role === "investor" ? "/investor" : "/admin";
    } else setError(data.error);
  }

  return (
    <main className="container">
      <div className="page-head">
        <h1>Log in</h1>
        <p>Welcome back to SurfacePitch.</p>
      </div>
      <form className="form" onSubmit={submit} style={{ paddingBottom: 60 }}>
        <div className="field">
          <label htmlFor="li-email">Email</label>
          <input id="li-email" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="li-pass">Password</label>
          <input id="li-pass" type="password" required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        {error && <div className="notice error">{error}</div>}
        <button className="btn btn-primary" disabled={busy} type="submit">
          {busy ? "Logging in…" : "Log in"}
        </button>
        <p style={{ fontSize: "0.88rem", color: "var(--ink-soft)" }}>
          New here? <a href="/signup" style={{ fontWeight: 600 }}>Create an account</a>
        </p>
      </form>
    </main>
  );
}
