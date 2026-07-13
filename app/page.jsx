"use client";
import Faq from "./components/Faq";

function DiscoveryCard({ name, sector, stage, city, ask, status }) {
  return (
    <div className="mock-card">
      <div className="pitch-top">
        <span className="pitch-name">{name}</span>
        <span className="badge tier">{status}</span>
      </div>
      <div className="badges">
        <span className="badge">{sector} · {stage}</span>
        <span className="badge">{city}</span>
        <span className="badge">Raising {ask}</span>
      </div>
    </div>
  );
}

function DiscoveryHeroMock() {
  return (
    <div className="mock-panel">
      <div className="mock-search">🔍 Search companies, sectors or cities</div>
      <div className="mock-filters">
        <span>Sector</span>
        <span>Stage</span>
        <span>Location</span>
        <span>Funding range</span>
        <span>Business status</span>
      </div>
      <div className="mock-results" aria-hidden="true">
        <DiscoveryCard name="AgroLink" sector="AgriTech" stage="Pre-seed" city="Nagpur, Maharashtra" ask="₹60L" status="Profile reviewed" />
        <DiscoveryCard name="PayVriddhi" sector="FinTech" stage="Early revenue" city="Jaipur, Rajasthan" ask="₹1.2Cr" status="New this week" />
        <DiscoveryCard name="CareSetu" sector="HealthTech" stage="Seed" city="Indore, MP" ask="₹45L" status="Profile complete" />
      </div>
      <p className="mock-caption">Explore companies according to your own interests and criteria.</p>
    </div>
  );
}

const STEPS = [
  {
    n: "01",
    title: "Founders apply",
    body: "Founders complete a structured application covering their company, market, progress, team and capital requirement.",
  },
  {
    n: "02",
    title: "Profiles are reviewed",
    body: "SurfacePitch reviews profile completeness and presentation readiness before a company becomes visible on the platform.",
  },
  {
    n: "03",
    title: "Investors discover",
    body: "Approved investors explore companies based on their own sectors, stages, locations and funding preferences.",
  },
  {
    n: "04",
    title: "Both sides choose to connect",
    body: "Investors request an introduction. When both sides agree, conversations and due diligence continue directly between them.",
  },
];

const REVIEWED_MEANS = [
  {
    title: "Profile completeness",
    body: "Required company and founder information has been submitted.",
  },
  {
    title: "Platform eligibility",
    body: "The application meets SurfacePitch's internal platform-access criteria.",
  },
  {
    title: "Presentation readiness",
    body: "The company profile is sufficiently clear and complete to be viewed.",
  },
  {
    title: "Independent investor decision",
    body: "SurfacePitch does not decide whether a company is suitable for investment. Investors assess every opportunity independently.",
  },
];

const TRUST_ITEMS = [
  {
    title: "Not publicly searchable",
    body: "Company pitches are available only to approved investor accounts and authorised platform administrators.",
  },
  {
    title: "Founders cannot view other pitches",
    body: "Founder accounts do not receive access to other founders' confidential pitch content.",
  },
  {
    title: "Investor access is reviewed",
    body: "Investor applications are reviewed before company pitch content becomes available.",
  },
  {
    title: "Viewing activity is recorded",
    body: "Platform access and pitch-viewing activity may be logged to support accountability and security.",
  },
  {
    title: "Founder controls",
    body: "Founders can manage whether their pitch is active and request removal according to platform terms.",
  },
];

const WHY_CARDS = [
  {
    title: "Structured company profiles",
    body: "Companies follow a consistent format, making opportunities easier to understand and compare.",
  },
  {
    title: "Founder-led video",
    body: "Investors can hear directly from the person building the company.",
  },
  {
    title: "Not a public directory",
    body: "Profiles are visible only to approved investors — never an open, searchable listing.",
  },
  {
    title: "Investor-controlled exploration",
    body: "Investors search and filter according to their own preferences.",
  },
  {
    title: "Direct introductions",
    body: "SurfacePitch enables the discovery and connection. Both sides control what happens next.",
  },
];

const SCALE_BLOCKS = [
  { title: "Across cities", body: "Discover companies beyond familiar startup hubs." },
  { title: "Across sectors", body: "Technology, healthcare, consumer, climate, finance and more." },
  { title: "Across stages", body: "From early validation to growing companies seeking their next phase." },
  { title: "On one network", body: "Structured profiles, short pitches, filters, shortlists and introductions." },
];

const FAQS = [
  {
    q: "Does SurfacePitch guarantee funding?",
    a: "No. SurfacePitch facilitates discovery and introductions. Fundraising depends on each company, investor interest, independent evaluation and discussions between both parties.",
  },
  {
    q: "Does SurfacePitch recommend investments?",
    a: "No. Company profiles are organised for discovery. Investors independently decide which companies they want to evaluate or contact.",
  },
  {
    q: "What does a “reviewed profile” mean?",
    a: "It means the profile has completed SurfacePitch's internal application and completeness review. It is not an investment recommendation or regulatory certification.",
  },
  {
    q: "Can other founders see my pitch?",
    a: "No. Company pitches are not visible to other founder accounts.",
  },
  {
    q: "Who can apply?",
    a: "Founders or co-founders building scalable companies and seeking relevant investor connections may apply. Platform access is subject to review.",
  },
  {
    q: "How are investors approved?",
    a: "Investor applications are reviewed before they receive access to private company content. The exact review level depends on the investor type and requested access.",
  },
  {
    q: "Does SurfacePitch handle investments?",
    a: "No. SurfacePitch currently facilitates discovery and introductions only. It does not collect investment funds or execute transactions.",
  },
  {
    q: "How much does it cost?",
    a: "Founding-cohort access and pricing will be shared transparently before activation. Applying for early access does not create a payment obligation.",
  },
  {
    q: "When will the platform launch?",
    a: "SurfacePitch is currently assembling its founding network. Approved applicants will receive launch and onboarding updates by email.",
  },
];

export default function Landing() {
  return (
    <main>
      {/* Hero */}
      <section className="hero container">
        <span className="eyebrow-badge">Founder–Investor Discovery · Launching in India</span>
        <h1>Great founders.<br />Finally found.</h1>
        <h2 className="sub">One place to be discovered. One place to discover.</h2>
        <p className="lede">
          SurfacePitch gives founders a structured way to present their companies through short
          video pitches and detailed business profiles. Investors can explore reviewed companies
          across sectors, stages and cities, filter them according to their own interests, and
          choose whom they want to connect with.
        </p>
        <div className="hero-actions">
          <a href="/signup?role=founder" className="btn btn-accent">Apply as a Founder</a>
          <a href="/signup?role=investor" className="btn btn-primary">Join as an Investor</a>
        </div>
        <p className="trust-line">Currently building the founding network of companies and investors across India.</p>
        <DiscoveryHeroMock />
      </section>

      {/* Problem */}
      <section className="section container" id="problem">
        <div className="section-head">
          <h2>Opportunity is everywhere. Discovery is not.</h2>
        </div>
        <div className="split">
          <div className="card">
            <h3>A good company can remain unseen.</h3>
            <p>
              Many founders struggle to reach relevant investors without personal networks,
              introductions or access to the right startup circles. Their location or lack of
              connections can limit whether their company is even considered.
            </p>
          </div>
          <div className="card">
            <h3>Relevant opportunities are difficult to find efficiently.</h3>
            <p>
              Investors receive fragmented referrals, unstructured decks and large volumes of
              unrelated outreach. Discovering companies outside their existing network requires
              significant time and effort.
            </p>
          </div>
        </div>
        <p className="callout">
          SurfacePitch is being built to make company discovery more structured, accessible and
          efficient for both sides.
        </p>
      </section>

      {/* One network, two sides */}
      <section className="section container">
        <div className="section-head">
          <h2>One network. Two sides. Better discovery.</h2>
        </div>
        <div className="split">
          <div className="card">
            <h3>Bring your company into view.</h3>
            <p>
              Present your business through a structured profile and short founder-led video.
              Explain the problem, product, progress, market and funding requirement in a format
              investors can review efficiently.
            </p>
            <ul>
              <li>Structured company profile</li>
              <li>Short video pitch</li>
              <li>Profile-readiness review</li>
              <li>Visibility to approved investors</li>
              <li>Investor-interest signals</li>
              <li>Direct connection requests</li>
            </ul>
            <a href="/signup?role=founder" className="btn btn-accent btn-small">Apply as a Founder</a>
          </div>
          <div className="card">
            <h3>Discover beyond your existing network.</h3>
            <p>
              Explore reviewed company profiles across sectors, stages and locations. Use your
              own preferences to search, shortlist and decide which companies deserve a closer look.
            </p>
            <ul>
              <li>Structured company discovery</li>
              <li>Sector, stage and location filters</li>
              <li>Consistent company information</li>
              <li>Short founder-led pitches</li>
              <li>Saved profiles and shortlists</li>
              <li>Direct introduction requests</li>
            </ul>
            <a href="/signup?role=investor" className="btn btn-primary btn-small">Join as an Investor</a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section container" id="how-it-works">
        <div className="section-head">
          <h2>How SurfacePitch works</h2>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Discovery preview */}
      <section className="section container">
        <div className="section-head">
          <h2>A wider view of what is being built.</h2>
          <p>
            Search companies, founders or cities. Filter by sector, stage, funding range,
            location, company status, revenue status or recently added.
          </p>
        </div>
        <div className="mock-panel">
          <div className="mock-search">🔍 Search companies, sectors, founders or cities</div>
          <div className="mock-filters">
            <span>Sector</span>
            <span>Stage</span>
            <span>Funding range</span>
            <span>Location</span>
            <span>Company status</span>
            <span>Revenue status</span>
            <span>Recently added</span>
          </div>
          <div className="card pitch-card">
            <div className="pitch-top">
              <span className="pitch-name">AgroLink</span>
              <span className="badge tier">Profile reviewed</span>
            </div>
            <p>Direct farm-to-kirana supply chain that cuts vegetable wastage by 30%.</p>
            <div className="badges">
              <span className="badge">AgriTech</span>
              <span className="badge">Pre-seed</span>
              <span className="badge">Nagpur, Maharashtra</span>
              <span className="badge">Raising ₹60L</span>
              <span className="badge">Founder: Asha Deshmukh</span>
              <span className="badge">Video · 1:40</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary btn-small" type="button" disabled>View profile</button>
              <button className="btn btn-ghost btn-small" type="button" disabled>☆ Save</button>
            </div>
          </div>
        </div>
      </section>

      {/* What "reviewed" means */}
      <section className="section container">
        <div className="section-head">
          <h2>Structured and reviewed — not recommended.</h2>
        </div>
        <div className="grid grid-2">
          {REVIEWED_MEANS.map((r) => (
            <div className="card" key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
        <p className="callout">
          A reviewed profile has completed SurfacePitch's internal eligibility and completeness
          review. It is not an investment recommendation or a guarantee of fundraising.
        </p>
      </section>

      {/* Trust and privacy */}
      <section className="section container">
        <div className="section-head">
          <h2>Private by design. Controlled by access.</h2>
        </div>
        <div className="check-list">
          {TRUST_ITEMS.map((t) => (
            <div className="item" key={t.title}>
              <span className="mark">✓</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why SurfacePitch */}
      <section className="section container">
        <div className="section-head">
          <h2>Discovery built differently.</h2>
          <p>How SurfacePitch works, compared to a pitch inbox or a public directory.</p>
        </div>
        <div className="grid grid-3">
          {WHY_CARDS.map((w) => (
            <div className="card" key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scale and vision */}
      <section className="section container">
        <div className="section-head">
          <h2>Opportunity does not belong to one city, sector or network.</h2>
          <p>
            A promising company may begin in Bengaluru, Nagpur, Jaipur, Kochi, Indore or anywhere
            else. SurfacePitch is being built so that discovery depends less on geography and
            access — and more on how clearly a company presents what it is building.
          </p>
        </div>
        <div className="grid grid-2">
          {SCALE_BLOCKS.map((b) => (
            <div className="card" key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Founding cohort */}
      <section className="section container">
        <div className="section-head">
          <h2>Help build the first SurfacePitch network.</h2>
          <p>
            We are onboarding a limited founding cohort of companies and investors who will test
            the platform, provide feedback and help shape how discovery works from day one.
          </p>
        </div>
        <div className="split">
          <div className="card">
            <h3>For founding companies</h3>
            <ul>
              <li>Early platform access</li>
              <li>Structured profile support</li>
              <li>Pitch-readiness feedback</li>
              <li>Opportunity to be among the first live profiles</li>
              <li>Direct product feedback channel</li>
            </ul>
            <a href="/signup?role=founder" className="btn btn-accent btn-small">Apply as a Founder</a>
          </div>
          <div className="card">
            <h3>For founding investors</h3>
            <ul>
              <li>Early access to the company network</li>
              <li>Personal onboarding</li>
              <li>Investment-preference setup</li>
              <li>Ability to influence filters and discovery features</li>
              <li>Founding-member recognition</li>
            </ul>
            <a href="/signup?role=investor" className="btn btn-primary btn-small">Join as an Investor</a>
          </div>
        </div>
        <p className="callout">
          Founding-cohort benefits and pricing, where applicable, will be shared before
          activation. No payment is required to submit an application.
        </p>
      </section>

      {/* Founder story */}
      <section className="section container">
        <div className="section-head">
          <h2>Why SurfacePitch is being built</h2>
        </div>
        <div className="founder-story">
          <p>
            SurfacePitch began with a personal frustration: years of trying to reach founders and
            investors through cold messages and receiving almost no response.
          </p>
          <p>
            That experience raised a larger question — how many capable founders and promising
            companies remain unseen simply because they are outside the right network?
          </p>
          <p>
            SurfacePitch is being built to give founders a structured way to present their
            companies and help investors discover opportunities beyond the circles they already know.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container" id="faq">
        <div className="section-head">
          <h2>Frequently asked questions</h2>
        </div>
        <Faq items={FAQS} />
      </section>

      {/* Final CTA */}
      <section className="section container">
        <div className="cta-band">
          <h2>The next company worth discovering could come from anywhere.</h2>
          <p>Join the founding SurfacePitch network — whether you are building a company or looking to discover one.</p>
          <div className="hero-actions">
            <a href="/signup?role=founder" className="btn btn-accent">Apply as a Founder</a>
            <a href="/signup?role=investor" className="btn btn-primary" style={{ background: "#fff", color: "var(--ink)" }}>Join as an Investor</a>
          </div>
        </div>
      </section>
    </main>
  );
}
