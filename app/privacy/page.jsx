export const metadata = { title: "Privacy Policy — SurfacePitch" };

export default function PrivacyPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Privacy Policy</h1>
        <p>This page is being finalised with legal counsel ahead of public launch.</p>
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <p>
          SurfacePitch facilitates company discovery and introductions. It does not provide
          investment advice, recommend investments, guarantee fundraising or execute investment
          transactions.
        </p>
      </div>
      <div className="card">
        <h3>What this policy will cover</h3>
        <p>
          The finalised Privacy Policy will describe what personal and company data SurfacePitch
          collects, how it is used, who can access founder pitch content, how long data is
          retained, and how you can request access to or deletion of your data. Until this page
          is finalised, questions about your data can be sent to our grievance contact.
        </p>
        <p style={{ marginTop: 10 }}>
          <a href="/contact#grievance" style={{ fontWeight: 600 }}>Contact the grievance team →</a>
        </p>
      </div>
    </main>
  );
}
