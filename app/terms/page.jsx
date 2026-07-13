export const metadata = { title: "Terms of Use — SurfacePitch" };

export default function TermsPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Terms of Use</h1>
        <p>This page is being finalised with legal counsel ahead of public launch.</p>
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <p>
          SurfacePitch facilitates company discovery and introductions. It does not provide
          investment advice, recommend any company or security, guarantee fundraising, execute
          investment transactions, or handle investment funds. Founders and investors are
          responsible for their own evaluation, due diligence, negotiations and decisions.
        </p>
      </div>
      <div className="card">
        <h3>What these terms will cover</h3>
        <p>
          The finalised Terms of Use will describe eligibility to use the platform, account
          responsibilities, acceptable use, how pitch content may be reviewed or removed,
          intellectual property, limitation of liability, and dispute resolution. Until this page
          is finalised, questions can be sent to our general enquiry contact.
        </p>
        <p style={{ marginTop: 10 }}>
          <a href="/contact" style={{ fontWeight: 600 }}>Contact SurfacePitch →</a>
        </p>
      </div>
    </main>
  );
}
