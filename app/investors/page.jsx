export const metadata = {
  title: "For Investors — SurfacePitch",
  description: "Discover reviewed company profiles across sectors, stages and cities, filter according to your own preferences, and choose whom to connect with.",
};

export default function InvestorsPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>One platform. A wider view of what is being built.</h1>
        <p>
          Discover reviewed founder profiles across sectors, stages and cities — without
          depending only on inbound emails, personal referrals or occasional pitch events.
        </p>
      </div>

      <div className="grid grid-3" style={{ margin: "24px 0" }}>
        <div className="card">
          <h3>Search your way</h3>
          <p>Filter using your own sector, stage, location and funding preferences.</p>
        </div>
        <div className="card">
          <h3>Review efficiently</h3>
          <p>Every company follows a consistent profile and pitch format.</p>
        </div>
        <div className="card">
          <h3>Choose independently</h3>
          <p>SurfacePitch provides discovery and access. You decide what deserves a closer look.</p>
        </div>
      </div>

      <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>What companies may be available</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: 24 }}>
          Reviewed company profiles spanning sectors such as FinTech, HealthTech, AgriTech,
          EdTech, SaaS, D2C, logistics, deep tech and clean tech, from early validation through
          growing revenue, and from every tier of Indian city — not only the usual startup hubs.
        </p>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>How investor access works</h2>
        <div className="grid grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <h3>Apply and set your preferences</h3>
            <p>Tell us your investor type, firm or network, and the sectors you're interested in.</p>
          </div>
          <div className="card">
            <h3>Get reviewed</h3>
            <p>Our team reviews every investor application before granting access to private company profiles — usually within one business day.</p>
          </div>
        </div>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Search, filter and shortlist</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch", marginBottom: 24 }}>
          Once approved, filter live company profiles by sector, stage, city tier and funding
          ask. Shortlist the ones you want to track, and request a direct introduction when
          you're ready.
        </p>

        <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Your responsibility</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "68ch" }}>
          SurfacePitch facilitates discovery and introductions only. It does not recommend
          companies, provide investment advice, or assess investment suitability. Due diligence,
          evaluation, negotiation and the investment decision are entirely yours.
        </p>
      </section>

      <div className="card" style={{ marginTop: 8, textAlign: "center", padding: 32 }}>
        <h3 style={{ marginBottom: 10 }}>Ready to discover companies on your own terms?</h3>
        <a href="/signup?role=investor" className="btn btn-primary">Join as an Investor</a>
      </div>
    </main>
  );
}
