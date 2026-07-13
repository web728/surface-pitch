export const metadata = {
  title: "Contact — SurfacePitch",
  description: "Get in touch with the SurfacePitch team.",
};

const CHANNELS = [
  { label: "General enquiry", email: "hello@surfacepitch.com" },
  { label: "Founder support", email: "founders@surfacepitch.com" },
  { label: "Investor access", email: "investors@surfacepitch.com" },
  { label: "Partnerships", email: "partnerships@surfacepitch.com" },
];

export default function ContactPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Contact SurfacePitch</h1>
        <p>Reach the right team directly — we read every message.</p>
      </div>

      <div className="grid grid-2" style={{ margin: "24px 0" }}>
        {CHANNELS.map((c) => (
          <div className="card" key={c.email}>
            <h3>{c.label}</h3>
            <p><a href={`mailto:${c.email}`} style={{ fontWeight: 600 }}>{c.email}</a></p>
          </div>
        ))}
      </div>

      <div className="card" id="grievance" style={{ scrollMarginTop: 80 }}>
        <h3>Privacy or grievance enquiry</h3>
        <p style={{ marginBottom: 6 }}>
          For concerns about your data, platform conduct, or to request removal of your profile,
          write to our grievance contact and we will respond within a reasonable time.
        </p>
        <p><a href="mailto:grievance@surfacepitch.com" style={{ fontWeight: 600 }}>grievance@surfacepitch.com</a></p>
      </div>
    </main>
  );
}
