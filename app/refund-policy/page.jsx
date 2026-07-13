export const metadata = { title: "Refund Policy — SurfacePitch" };

export default function RefundPolicyPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Refund and Cancellation Policy</h1>
        <p>This page is being finalised with legal counsel ahead of public launch.</p>
      </div>
      <div className="card">
        <p>
          SurfacePitch does not currently charge for platform access. No payment is required to
          apply during the founding-cohort stage. Once paid plans are introduced, this page will
          set out the applicable refund and cancellation terms before any payment is collected.
        </p>
        <p style={{ marginTop: 10 }}>
          <a href="/contact" style={{ fontWeight: 600 }}>Contact SurfacePitch →</a>
        </p>
      </div>
    </main>
  );
}
