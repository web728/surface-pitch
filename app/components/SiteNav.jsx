"use client";
import { useState } from "react";

function LogoutButton() {
  return <button className="btn btn-ghost btn-small" type="submit">Log out</button>;
}

const LINKS = [
  { href: "/founders", label: "For Founders" },
  { href: "/investors", label: "For Investors" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

export default function SiteNav({ session, home }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href={home} className="logo">
          Surface<span className="tick">Pitch</span>
        </a>

        <div className="nav-links desktop-only">
          {session ? (
            <>
              <span>{session.name}</span>
              <form action="/api/auth/logout" method="POST" style={{ display: "inline" }}>
                <LogoutButton />
              </form>
            </>
          ) : (
            <>
              {LINKS.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
              <a href="/login">Sign In</a>
              <a href="/signup" className="btn btn-accent btn-small">Request Early Access</a>
            </>
          )}
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="nav-mobile-panel">
          {session ? (
            <>
              <span style={{ padding: "10px 0", fontWeight: 600 }}>{session.name}</span>
              <form action="/api/auth/logout" method="POST">
                <button className="btn btn-ghost btn-small" type="submit" style={{ width: "100%" }}>Log out</button>
              </form>
            </>
          ) : (
            <>
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              ))}
              <a href="/login" onClick={() => setOpen(false)}>Sign In</a>
              <a href="/signup" className="btn btn-accent btn-small" style={{ marginTop: 8, textAlign: "center" }} onClick={() => setOpen(false)}>
                Request Early Access
              </a>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
