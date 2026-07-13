export const metadata = {
  title: "For Founders — SurfacePitch",
  description: "Present your company through a structured profile and short video pitch, and become discoverable to approved investors across India.",
};

export default function FoundersPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Your location should not decide whether your company is seen.</h1>
        <p>
          Present your business clearly, complete the platform review process, and become
          discoverable to approved investors looking across India.
        </p>
      </div>

      <div className="grid grid-3" style={{ margin: "24px 0" }}>
        <div className="card">
          <h3>Tell the complete story</h3>
          <p>Combine structured business information with a short founder-led video.</p>
        </div>
        <div className="card">
          <h3>Improve how you present</h3>
          <p>Receive feedback on clarity and profile completeness before going live.</p>
        </div>
        <div className="card">
          <h3>Be discovered beyond your network</h3>
          <p>Investors can find your company based on their own interests and preferences.</p>
        </div>
      </div>

      <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Who can apply</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: 24 }}>
          Founders or co-founders building scalable companies and seeking relevant investor
          connections may apply, from any city, sector or stage. Platform access is subject to review.
        </p>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>What the application covers</h2>
        <div className="grid grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <h3>Business details</h3>
            <p>Your city, sector, stage, one-line summary, business description, traction and funding requirement.</p>
          </div>
          <div className="card">
            <h3>A short video pitch</h3>
            <p>1–2 minutes covering problem, solution, traction, team and ask. Production quality doesn't matter — clarity does.</p>
          </div>
        </div>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Review process</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: 24 }}>
          Every submitted pitch is reviewed by the SurfacePitch team before it becomes visible to
          investors. You'll receive written feedback either way — if your pitch needs changes,
          you can revise and resubmit.
        </p>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>What you receive</h2>
        <div className="grid grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <ul style={{ paddingLeft: 18, color: "var(--ink-soft)", display: "flex", flexDirection: "column", gap: 6 }}>
              <li>A structured, reviewed company profile</li>
              <li>Visibility to approved investors across India</li>
              <li>Feedback on presentation and clarity</li>
              <li>Investor-interest analytics — views, shortlists, connection requests</li>
              <li>Direct connection requests from interested investors</li>
            </ul>
          </div>
          <div className="card">
            <h3>Privacy protections</h3>
            <p>
              Your pitch is never visible to other founder accounts. Only approved investors and
              SurfacePitch administrators can view it, and viewing activity is logged.
            </p>
          </div>
        </div>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>What SurfacePitch does not guarantee</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch" }}>
          SurfacePitch does not guarantee funding, promise investor meetings, or claim your
          company is investment-ready. It provides a structured way to be discovered — the
          decision to connect and invest rests entirely with investors.
        </p>
      </section>

      <div className="card" style={{ marginTop: 8, textAlign: "center", padding: 32 }}>
        <h3 style={{ marginBottom: 10 }}>Ready to be discovered?</h3>
        <a href="/signup?role=founder" className="btn btn-accent">Apply as a Founder</a>
      </div>
    </main>
  );
}
