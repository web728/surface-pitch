export const metadata = { title: "Investor Notice — SurfacePitch" };

export default function InvestorNoticePage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Investor Notice and Risk Declaration</h1>
        <p>This page is being finalised with legal counsel ahead of public launch.</p>
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <p>
          SurfacePitch is a discovery and connection platform only. It does not provide
          investment advice, does not handle or pool funds, does not execute investments, and
          does not charge success fees linked to transactions. SurfacePitch is not a stock
          exchange or an intermediary registered with SEBI. All investment decisions and
          transactions occur directly between founders and investors, off-platform, at their own
          discretion and risk.
        </p>
      </div>
      <div className="card">
        <h3>What this notice will cover</h3>
        <p>
          The finalised notice will set out the risks of early-stage investing, the limits of
          what "reviewed" and "approved" mean on SurfacePitch (platform-access review, not
          investment endorsement or regulatory certification), and each party's independent
          responsibility for due diligence and decision-making.
        </p>
      </div>
    </main>
  );
}
