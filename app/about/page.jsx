export const metadata = {
  title: "About — SurfacePitch",
  description: "Why SurfacePitch is being built: a structured founder–investor discovery network.",
};

export default function AboutPage() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>Why SurfacePitch is being built</h1>
      </div>

      <div className="founder-story" style={{ margin: "16px 0 40px" }}>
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

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3>The problem</h3>
          <p>
            Fundraising in India still runs on warm intros, metros and personal networks. A
            founder's location or lack of connections can decide whether their company is even
            considered — regardless of what they've built. Investors, meanwhile, rely on
            fragmented referrals and unstructured outreach to find opportunities outside their
            existing circle.
          </p>
        </div>
        <div className="card">
          <h3>The mission</h3>
          <p>
            One place to be discovered. One place to discover. SurfacePitch is a structured
            founder–investor discovery network — founders present their companies through
            reviewed profiles and short video pitches, and investors explore, filter and connect
            on their own terms.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3>Where we are today</h3>
        <p>
          SurfacePitch is currently assembling its founding network of companies and investors
          across India. The platform starts with structured company profiles and founder-led
          video pitches; the long-term vision is a discovery network spanning every sector,
          stage and city in India, and eventually beyond.
        </p>
      </div>

      <div className="card">
        <h3>What SurfacePitch is not</h3>
        <p>
          SurfacePitch facilitates company discovery and direct introductions. It does not
          provide investment advice, recommend any company or security, guarantee fundraising,
          execute investment transactions, or handle investment funds. Founders and investors are
          responsible for their own evaluation, due diligence, negotiations and decisions.
        </p>
      </div>
    </main>
  );
}
