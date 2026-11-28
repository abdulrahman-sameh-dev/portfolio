import type { CaseStudySection } from "./case-study-first-onw-hr";

const gateG3Ts = `case "G3": {
  if (!has(c, "G2")) m.push("G2 not satisfied");
  const rec = c.recommendation;
  if (!rec) return fail(...m, "no recommendation");
  if (rec.status !== "submitted") m.push("recommendation not submitted for review");
  for (const s of REC_SECTIONS_TO_WRITE)
    if (!rec.sections[s]?.trim()) m.push(\`missing section: \${s}\`);
  // Independent review: the approver can never be the author
  if (!opts.allowSelfApproval && opts.approverId !== undefined
      && rec.prepared_by === opts.approverId)
    m.push("approver must not be the author (independent review)");
  return fail(...m);
}`;

export const sonbolCaseStudy: {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  status: string;
  tags: string[];
  highlights: [string, string];
  sections: CaseStudySection[];
} = {
  slug: "sonbol",
  title: "Sonbol (سُنبُل)",
  status: "Live MVP",
  tags: ["Next.js", "TypeScript", "PostgreSQL", "PGlite", "Neon"],
  highlights: [
    "Trust enforced in code: gate G3 makes independent engineer approval a database-backed invariant, not a team policy.",
    "Bilingual farmer flow with no accounts: tracking code, shareable status link, WhatsApp share and printable receipt.",
  ],
  subtitle:
    "Designing and shipping a farmer-facing service MVP in 48 hours — a gated case pipeline where no recommendation reaches a farmer without an independent engineer's approval.",
  summary:
    "A soil-analysis service prototype for farmers in West Minya: Next.js + Postgres, a public request flow with token-based tracking, and a role-based back office enforcing a six-gate quality pipeline.",
  sections: [
    {
      id: "executive-summary",
      label: "01 // Executive Summary",
      title: "Overview",
      blocks: [
        {
          kind: "paragraph",
          text: "Sonbol (سُنبُل — 'ear of wheat') is a service concept my team developed for the Digital Egypt Pioneers Initiative (DEPI) entrepreneurship course, and pitched on November 28, 2026. The service connects smallholder farmers in West Minya and the new reclamation lands with soil analysis (through external accredited labs), a team of agricultural engineers, engineer-approved recommendations, and season-long follow-up. Organic fertilizer and inputs are resold, not manufactured. My role on the four-person team was Product & Technology Lead: I scoped the product and designed and built the working prototype myself.",
        },
        {
          kind: "table",
          headers: ["Verified Project Facts", "Value"],
          rows: [
            ["My role", "Product & Technology Lead (team of 4)"],
            ["Context", "DEPI entrepreneurship course — team pitch, presented Nov 28, 2026"],
            ["Stack", "Next.js 16, React 19, TypeScript, PostgreSQL (raw SQL migrations, no ORM)"],
            ["Database", "PGlite (embedded) locally, Neon serverless Postgres in production"],
            ["Hosting", "Vercel"],
            ["Quality pipeline", "6 gates (G1–G6) with enforced independent engineer approval at G3"],
            ["Back-office roles", "4 — admin, ops, field, engineer"],
            ["Automated tests", "18 tests across 4 suites (gates, full flow, requests, admin)"],
            ["UI languages", "English default with Arabic (RTL) toggle"],
            ["Build time", "~48 hours, from scope decision to deployed demo"],
            ["Status", "Live prototype — pre-revenue, no paying customers yet"],
          ],
        },
        {
          kind: "paragraph",
          text: "Honesty note, because a portfolio should not oversell: Sonbol is a validated concept with a working prototype, not a launched business. Our field validation is 15 farmer interviews showing strong interest — not paid demand — and every figure in the pitch deck (market sizes, pricing, break-even) is a planning estimate, not observed revenue. What is real is the software: the full request-to-recommendation pipeline runs today at the live demo link.",
        },
      ],
    },
    {
      id: "problem-scope",
      label: "02 // Problem & Scope",
      title: "Four Services, Nothing Else",
      intro:
        "The pitch deadline forced the most valuable product decision of the project: a ruthless scope cut.",
      blocks: [
        {
          kind: "paragraph",
          text: "Smallholder farmers in West Minya (typical holdings of 5–10 feddan, from our interviews) make fertilizer and treatment decisions with little data. Lab soil analysis exists but is hard to access, and advice usually comes from input sellers with a conflict of interest. Sonbol's answer is a managed service: we collect the sample, an accredited external lab analyzes it, an agricultural engineer interprets the results and writes a recommendation, and we follow up through the season. Fertilizer is resold as a convenience, so the product only needs a simple order record.",
        },
        {
          kind: "hurdle",
          title: "Scope under a 48-hour deadline",
          problem:
            "The older business plan implied a much larger system: supplier scoring, input batches, invoices, payments, a mobile app, and AI features. With the pitch two days away, building any of that meant finishing none of it.",
          solution:
            "I cut the scope to the four services the team actually validated in interviews — soil analysis, engineer support, recommendations, follow-up — plus one simple order record for resold fertilizer. Everything else was explicitly deferred, and that cut is what let a real, working pipeline exist on pitch day instead of a slide about one.",
        },
        {
          kind: "list",
          items: [
            "Kept: soil sample intake, lab report tracking, engineer recommendation workflow, follow-up scheduling, one order record per case.",
            "Cut (deferred): payments and invoicing, supplier scoring, batch inventory, native mobile app, AI-driven recommendations.",
            "Reasoning: the committee evaluates whether the team can execute a focused plan; a small system that works beats a large one that is described.",
          ],
        },
      ],
    },
    {
      id: "architecture",
      label: "03 // Architecture",
      title: "One Next.js App, Two Audiences",
      intro:
        "A single application serves the public farmer flow and the team's private back office, sharing one Postgres schema.",
      blocks: [
        {
          kind: "paragraph",
          text: "The public side has no farmer accounts at all: a farmer (or a field agent on their behalf) submits a request, and the system returns a tracking code and a shareable status link. The private side is a role-based back office where staff move each case through the gate pipeline, with every transition written to an audit log. Local development runs on embedded PGlite so any teammate can run the app with zero setup; production uses Neon serverless Postgres. Data access is raw SQL migrations by deliberate choice — the schema is small, the queries are explicit, and there is no ORM layer to learn or misconfigure under deadline.",
        },
        {
          kind: "table",
          headers: ["Layer", "Decision"],
          rows: [
            ["Public flow", "Request form → tracking code → status page at /s/<token> → share/copy/WhatsApp/printable PDF receipt"],
            ["Back office", "Role-based (admin / ops / field / engineer): case pipeline, KPI page, CSV export, user management"],
            ["Data model", "14 tables: users, farms, plots, cases, case_gates, samples, lab_reports, recommendations, follow_ups, issues, product_orders, farm_requests, audit_log, schema_migrations"],
            ["Migrations", "Plain SQL files applied by a small runner script; PGlite locally, DATABASE_URL for Neon"],
            ["Demo path", "/demo renders a clearly-labeled fictional sample case so anyone can see the flow without real farm data"],
            ["i18n", "English default, Arabic RTL toggle — farmers and engineers can each work in their language"],
          ],
        },
      ],
    },
    {
      id: "gates",
      label: "04 // The Gate Pipeline",
      title: "Trust as a Hard Rule, Not a Promise",
      intro:
        "The service's whole credibility rests on one claim: a qualified engineer stands behind every recommendation. The software enforces it.",
      blocks: [
        {
          kind: "paragraph",
          text: "Every case moves through six gates: G1 sample accepted, G2 lab report accepted, G3 recommendation approved, G4 product accepted, G5 order released, G6 case closed. Gates are pure functions over a case snapshot — no database access — which makes them cheap to test exhaustively. G3 is the hard rule: a recommendation cannot pass unless all seven required sections are written, the case has a verified lab report, and the approving engineer is not the person who wrote it. Independent review is a database-backed invariant, not a team policy.",
        },
        {
          kind: "code",
          title: "G3 — engineer approval (from src/lib/gates.ts, strings translated)",
          lang: "ts",
          code: gateG3Ts,
        },
        {
          kind: "paragraph",
          text: "The recommendation itself follows an 8-part structure taken from the team's pilot plan: farm and crop stage, sample and lab details, results with units and methods, the engineer's interpretation and its limits, the recommendation (nutritional goal, product type, quantity, timing, application method), irrigation considerations, safety precautions and reassessment conditions, and finally the approval block — which the system fills automatically at approval time, so the engineer writes the other seven.",
        },
        {
          kind: "hurdle",
          title: "Advice from sellers is the status quo",
          problem:
            "Farmers' default source of guidance is input sellers, whose incentive is to sell more product. A new service has to be visibly more trustworthy than free advice.",
          solution:
            "Trust was made structural: sample identity and chain-of-custody checks at G1, lab-report verification at G2, and a recommendation that literally cannot ship until a second engineer approves it at G3 — with the full audit trail visible to the team.",
        },
      ],
    },
    {
      id: "farmer-experience",
      label: "05 // Farmer Experience",
      title: "No Logins, No App, No Friction",
      blocks: [
        {
          kind: "hurdle",
          title: "Farmers will not create accounts",
          problem:
            "Our target users have limited connectivity, older phones, and no reason to remember a password for a service they use a few times per season. Requiring sign-up would quietly kill adoption — and the pitch demo.",
          solution:
            "Identity is a tracking code, not an account. Submitting a request returns a code and a status link that works for anyone who holds it, with one-tap share to WhatsApp, a copyable link, and a printable receipt (with QR) a field agent can hand over on paper.",
        },
        {
          kind: "hurdle",
          title: "The committee needs to try it, and there are no real farms yet",
          problem:
            "A pre-launch product has no real cases to show, but judges and farmers both need to see the experience, not hear it described.",
          solution:
            "A public /demo page renders a complete, clearly-marked fictional case — request, status timeline, sample lab parameters, the engineer review step, and follow-up — so anyone can walk the whole flow in a minute without touching real data.",
        },
        {
          kind: "paragraph",
          text: "This flow is also what we showed during field validation: 15 farmers and producers across West Minya and the Qattara Depression area saw the prototype and the service concept, and every one of them asked to continue with the service. We record that as interest, not paid demand — the honest reading is that the concept deserves a pilot, and the deck says exactly that.",
        },
      ],
    },
    {
      id: "validation-pitch",
      label: "06 // Validation & Pitch",
      title: "Numbers That Admit What They Are",
      blocks: [
        {
          kind: "paragraph",
          text: "The pitch deck (16 slides, built to the DEPI rubric) pairs the prototype with a full Business Model Canvas and a market sizing grounded in real figures: 10.5M feddan of reclaimed land nationally (TAM, from the team's research), 1.5M feddan in the current national reclamation project (SAM), Minya's ~483K feddan share (CAPMAS data via press), down to a concrete first cohort of 28 pilot farms around the Qattara Depression. A first-year 200–250K feddan ambition is labeled on the slide as a vision, not a forecast.",
        },
        {
          kind: "paragraph",
          text: "The financial slide keeps the same discipline: a single EGP 6,000 farmer package as the working price assumption, an estimated EGP 1,700 contribution per case, and break-even computed from the team's four-month operating estimate (~126K EGP) at roughly 19 farmers per month — each figure marked as sourced from the team's plan or as an estimate. Open questions we deliberately left visible rather than papered over: how the per-farmer package relates to per-feddan pricing, and which operating cost figure is final.",
        },
        {
          kind: "list",
          items: [
            "15 farmer/producer interviews completed (holdings 5–10 feddan; a few up to 200 feddan shared among ~10 people).",
            "100% of interviewees asked to continue — recorded as interest, explicitly not as paid demand.",
            "Zero sales to date; all revenue figures are planning estimates, labeled as such in the deck.",
            "Funding ask: EGP 250K (60K for the MVP) covering the first two months of a pilot.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      label: "07 // Outcome & What's Next",
      title: "What Shipped, What I Learned",
      blocks: [
        {
          kind: "paragraph",
          text: "In about 48 hours the team went from a business plan PDF to a deployed product the committee could actually use: a bilingual public request flow, a gated back office with four roles, KPI and CSV reporting, a demo path, and 18 passing tests around the gate rules and the request flow. The pitch presented on November 28, 2026 with the live prototype behind a QR code on the final slide.",
        },
        {
          kind: "list",
          items: [
            "Scope discipline is a feature: cutting payments, inventory and AI is what made a working demo possible at all.",
            "Trust claims should be invariants in code — 'an engineer approves everything' means nothing unless the software makes the alternative impossible.",
            "Design for the user's reality: no logins, WhatsApp sharing, and paper receipts matter more than framework choices for this audience.",
            "Next steps if the pilot proceeds: run the 28-farm cohort, integrate a real lab's report intake, and settle per-feddan pricing against the per-farmer package.",
          ],
        },
      ],
    },
  ],
};
