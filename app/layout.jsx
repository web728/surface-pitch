import "./globals.css";
import { getSession } from "@/lib/auth";
import SiteNav from "./components/SiteNav";

const title = "SurfacePitch — Great founders. Finally found.";
const description =
  "A structured founder–investor discovery network. Founders present their companies; investors discover them across sectors, stages and cities, and choose whom to connect with.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

export default async function RootLayout({ children }) {
  const session = await getSession();
  const home =
    session?.role === "founder" ? "/founder" :
    session?.role === "investor" ? "/investor" :
    session?.role === "admin" ? "/admin" : "/";

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteNav session={session} home={home} />
        {children}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <div className="logo">Surface<span className="tick">Pitch</span></div>
                <p className="tagline">Great founders. Finally found.</p>
                <p className="tagline">One place to be discovered. One place to discover.</p>
              </div>
              <div>
                <h4>Platform</h4>
                <ul>
                  <li><a href="/founders">For Founders</a></li>
                  <li><a href="/investors">For Investors</a></li>
                  <li><a href="/#how-it-works">How It Works</a></li>
                  <li><a href="/about">About</a></li>
                  <li><a href="/#faq">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h4>Legal</h4>
                <ul>
                  <li><a href="/contact">Contact</a></li>
                  <li><a href="/privacy">Privacy Policy</a></li>
                  <li><a href="/terms">Terms of Use</a></li>
                  <li><a href="/refund-policy">Refund Policy</a></li>
                  <li><a href="/investor-notice">Investor Notice</a></li>
                  <li><a href="/contact#grievance">Grievance Contact</a></li>
                </ul>
              </div>
            </div>
            <p className="compliance">
              SurfacePitch facilitates company discovery and introductions. It does not provide
              investment advice, recommend investments, guarantee fundraising or execute
              investment transactions.
            </p>
            <p style={{ marginTop: 10 }}>hello@surfacepitch.com · © {new Date().getFullYear()} SurfacePitch</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
