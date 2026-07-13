# SurfacePitch — Launch Playbook

This is the operating plan that goes with the code. It reflects the July 2026 regulatory and competitive reality in India.

## 1. The legal line you must not cross

Equity crowdfunding has no legal pathway in India: SEBI's 2014 consultation paper was never converted into regulations. Platforms that pool money or facilitate securities transactions must be SEBI-registered AIFs (the LetsVenture route) or use structures like Tyke's CSOP. SurfacePitch avoids this entire regulatory burden by being a discovery and connection platform only.

Concretely, that means SurfacePitch must never: handle, hold, or route investor money; recommend, rank as "investment advice," or endorse any startup as an investment; charge any fee linked to a completed transaction (success fees are the trigger for intermediary regulation); or execute, document, or witness any investment. Subscriptions for access and pitch-improvement services are fine — they are fees for a media/screening service, not for investment facilitation. The compliance disclaimer is already in the platform footer. Before incorporation, get a written opinion from a securities lawyer (budget ₹1.5–3L) confirming this positioning, and revisit it before ever adding syndication features.

Also note: many angels invest through SEBI Angel Funds, which from September 2025 may raise only from Accredited Investors (existing funds have until September 2026 to transition). This doesn't restrict SurfacePitch — your investors browse as individuals — but it is useful context when talking to angel networks.

## 2. Competitive positioning (one paragraph you should memorize)

LetsVenture and AngelList India are transaction platforms built around syndicates and AIF structures; Tyke is retail micro-investment via CSOPs; OpenVC and cold email are unstructured lists; demo days and pitch events are episodic and metro-centric. Nobody offers asynchronous, screened, rated, video-first discovery of Tier 2/3 founders for verified investors, with no transaction layer. That is the wedge. If asked "why won't LetsVenture just add this," the answer is: their economics run on transactions and AIF management, so pre-transaction discovery from non-metro founders is their cost center and your entire product.

## 3. Go-to-market: the first 90 days

Weeks 1–2, foundation: incorporate the Private Limited Company, open the bank account, get the legal opinion started, deploy the platform (Vercel + Neon Postgres, ~₹0–2K/month at this scale), and put the landing page live to start collecting the waitlist.

Weeks 3–6, founding investors first: personally recruit 15–20 founding investors in Bangalore, Mumbai, and Delhi NCR. Offer lifetime-discount or 6-months-free "Founding Investor" status. Sources: your own network, angel network members (IAN, Mumbai Angels, Chennai Angels members invest individually too), LinkedIn outreach referencing Tier 2/3 deal flow specifically, and micro-VC analysts (they feel the sourcing pain most). The pitch to them is the 60-second pitch you already have. Ask each one two questions: "How do you source deals today?" and "What would make you check a platform like this weekly?" — write every answer down.

Weeks 5–10, founders second: recruit 50–100 founders from Pune, Jaipur, Ahmedabad, Indore, Coimbatore, Kochi, and Nagpur through incubators (every Tier 2 city has state-backed ones — iCreate Ahmedabad, T-Hub reach, STPI centers), college E-cells and alumni groups, and founder WhatsApp/Discord communities. Free early access. Screen and rate every pitch manually yourself — at this stage, you are the rating algorithm, and the feedback you write is the product founders will pay for later.

Weeks 8–13, prove the loop: track weekly-active investors, pitches viewed per investor session, shortlists, and connection requests. Personally follow up on every connection to learn whether meetings happened. The number that matters most: how many investors come back in week 2 without being prompted.

Turn on payments only when: at least 40 live pitches rated 6+, at least 10 investors returning weekly, and at least 15 founder–investor meetings traceable to the platform.

## 4. Metrics that define success (and the $1M path, honestly)

At full pricing, ₹1M ARR (~₹8.3Cr) needs roughly 300 paying founders plus 60 paying investors — or smaller mixes. The realistic 12-month target after paid launch is ₹40–80L ARR (150–300 founders, 15–30 investors), which is a strong seed-fundable outcome for a marketplace. The $1M figure is achievable but is a year-3 shape, and investors will trust you more for saying so. The leading indicators to report monthly: live rated pitches, weekly-active verified investors, connection requests, meetings held, and founder NPS on the feedback quality.

## 5. Product roadmap after MVP

Phase 2 (months 2–4): transactional email, Razorpay subscriptions, Cloudflare Stream with signed URLs and per-investor watermarking, two-way connection acceptance with contact reveal, pitch-improvement token purchase flow.

Phase 3 (months 4–8): founder analytics dashboard v2 (which filters surfaced you, watch-time), investor saved searches and weekly digest email, second pitch slots, admin audit log, AI-assisted rating trained on your manual ratings and outcomes.

Phase 4 (months 8+): mobile app, investor syndication features (only after fresh legal review — this is where SEBI intermediary questions begin), Gulf/GCC investor expansion targeting NRI capital.

## 6. Risks and the honest answers

Cold start: solved by sequencing (investors first, free) — but if founding investors won't commit 30 minutes a week, stop and re-examine before building further. Investor willingness to pay ₹79,999/year: unproven; the founding-investor interviews exist to test this — be ready to land at ₹30–50K/year. Founder quality from Tier 2/3: your screening plus written feedback is the moat; never let a weak pitch go live to hit volume numbers, because curation is the entire brand. Copycats: the defensibility is the rated corpus and investor trust, both of which compound with time and neither of which can be cloned in a weekend.
