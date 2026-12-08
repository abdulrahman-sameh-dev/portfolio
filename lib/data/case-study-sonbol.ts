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
  topCta?: { title: string; text: string; href: string; label: string; meta?: string };
  sections: CaseStudySection[];
} = {
  slug: "sonbol",
  title: "Sonbol (سُنبُل)",
  status: "Delivered · MVP live",
  tags: ["New Venture", "Project Management", "Next.js", "PostgreSQL", "Pitch + Video"],
  highlights: [
    "Technical lead on a four-person venture: the service scope, a six-gate quality model, a working prototype, the pitch deck and explainer video, and a 12-week pilot plan rebuilt after a trainer's review, presented to the programme's final panel on 7 December 2026 and delivered as six standalone planning artifacts.",
    "The product half is real code: a no-login farmer flow and a six-gate pipeline where an independent engineer's approval is a database invariant.",
  ],
  subtitle:
    "A soil-analysis service for smallholder farmers, taken from a business plan to a working prototype, a 16-slide pitch, a 3-minute explainer video and a 12-week pilot plan, presented to the programme's final panel on 7 December 2026, in a four-person team.",
  summary:
    "A four-person service venture for farmers in West Minya: the team's field research and costed pilot model, the Next.js prototype I built that enforces independent engineer approval, and the project management pack delivered as six standalone documents.",
  topCta: {
    title: "Read the pitch as a page",
    text: "The 16-slide deck that went to the programme, rebuilt in Sonbol's own colours: the customer, the service, the prototype, the six gates, the business model, the pilot economics and the four-month plan.",
    href: "/case-studies/sonbol/pitch",
    label: "Open the pitch",
    meta: "16 slides · explainer video · PDF download",
  },
  sections: [
    {
      id: "executive-summary",
      label: "01 // Executive Summary",
      title: "What Sonbol Is, and What I Actually Did",
      blocks: [
        {
          kind: "paragraph",
          text: "Sonbol (سُنبُل, \"ear of wheat\") is a service venture my four-person team developed in the Digital Egypt Pioneers Initiative (DEPI). It started in the programme's entrepreneurship course, where the team pitched it on 28 November 2026, and it became my final project on the project management track, presented to the final panel on 7 December 2026. It sells one complete decision to a farmer: a soil sample is taken, an accredited external lab analyses it, an agricultural engineer interprets the results, a second engineer approves the recommendation, the inputs are supplied, and the farm is followed up through the season. We own no lab and no factory. That scope decision is what made the service launchable by a student team.",
        },
        {
          kind: "paragraph",
          text: "I was the Technical Lead in a four-person entrepreneurship team, and a member of that team in the plan and the pitch. I owned the service scope and the quality model, designed and built the working prototype, produced the pitch deck and the explainer video, and helped rebuild the project management plan after a professional review. The market research, the customer interviews and the business-model and financial research were the team’s work, not mine, and this page credits them as such. It covers the whole arc, not just the code, because the venture work is the part that is hardest to prove anywhere else.",
        },
        {
          kind: "table",
          headers: ["Project at a glance", "Value"],
          rows: [
            ["My role", "Technical Lead, four-person team (scope, quality model, prototype, deck, video)"],
            ["Context", "DEPI: entrepreneurship-course venture and project management final project; pitch 28 Nov 2026; final panel 7 Dec 2026"],
            ["Deliverables", "Pitch deck (16 slides), 3-minute explainer video, working prototype, project management plan v2.0, and six standalone planning artifacts"],
            ["Customer", "Smallholder and graduate farmers in West Minya, typically 5 to 10 feddan"],
            ["Pilot design", "8 to 10 farms over 4 months"],
            ["Unit economics", "EGP 92,700 package per 5-feddan farm, EGP 25,300 profit, break-even at about 2 farms per month"],
            ["Ask", "EGP 250,000 for the four-month pilot"],
            ["Prototype", "Next.js 16 + PostgreSQL, no-login farmer flow, role-based back office, six quality gates"],
            ["Status", "Delivered: final panel presented 7 Dec 2026; prototype live; pilot not started; pre-revenue, no paying customers"],
          ],
        },
        {
          kind: "paragraph",
          text: "Three kinds of work are visible here: the team’s entrepreneurship work (problem, customer, market, business model, ask, which I took part in as a team member), the project management work (scope, work breakdown, schedule, decision gates, risks, and a plan rebuilt after a professional review), and the product engineering I did myself (a prototype that runs today).",
        },
        {
          kind: "paragraph",
          text: "Honesty note, because a portfolio should not oversell: Sonbol is a validated concept with a working prototype, not a launched business. The field work is 15 interviews showing interest, not paid demand. Every price, margin and break-even figure below is a planning assumption the team chose, not observed revenue. What is real is the work: the team’s research and model, and the plan, deck, video and software I built.",
        },
      ],
    },
    {
      id: "customer-market",
      label: "02 // Customer & Market",
      title: "Who Pays, and Why They Would Switch",
      intro:
        "The customer is not \"a farmer\". It is a specific person making a specific decision with money they cannot easily replace.",
      blocks: [
        {
          kind: "paragraph",
          text: "The customer we wrote the service for is a young agriculture graduate or a smallholder working 5 to 10 feddan in West Minya. They are investing in a season, they know organic fertilizer matters, and they do not know how much to apply or which product fits their soil. Their current advisor is the input seller, whose income depends on selling more product. That conflict of interest is the opening: the same recommendation, from someone who is not paid on volume and who signs their name to it.",
        },
        {
          kind: "table",
          headers: ["Market layer", "Size", "Source and status"],
          rows: [
            ["TAM: reclaimed land nationally", "10.5M feddan", "Team research in the business plan"],
            ["SAM: the national reclamation project", "1.5M feddan", "Team research in the business plan"],
            ["Beachhead: West Minya, including Qattara", "about 500K feddan", "Team research. Not independently verified: national statistics for all of Minya are close to this number, so treat it as a working figure, not a citation"],
            ["Year-one ambition", "200K to 250K feddan", "Labelled in the deck as a vision reachable through partnerships, not a forecast"],
            ["What the pilot can prove", "8 to 10 farms", "The only number the 250K ask is designed to test"],
          ],
        },
        {
          kind: "hurdle",
          title: "Sizing a market with no research budget",
          problem:
            "There is no paid market report behind this project and no way to buy one. The obvious shortcut, quoting a national statistics figure, describes a different geography than the one we sell in, and would have been the first thing a judge or an investor pulled apart.",
          solution:
            "We kept the layers separate and labelled each one: national reclaimed land, the reclamation programme, the district we can actually reach, and the pilot we can actually run. The first-year number stayed on the slide as a stated ambition with a named route (associations, landowners, reclamation programmes), because a goal is defensible and a fake calculation is not.",
        },
      ],
    },
    {
      id: "business-model",
      label: "03 // Business Model",
      title: "One Package Price, a Thin Margin, and a Cash Trap",
      blocks: [
        {
          kind: "paragraph",
          text: "Revenue comes from a per-farm package rather than a subscription. For a 5-feddan farm the package combines an expert visit, soil analysis, the engineer-approved recommendation, the fertilizer itself (bought from a supplier and resold, never manufactured by us) and the season's follow-up. Phase two would add paid consultations and analysis-only visits for farms that do not buy inputs.",
        },
        {
          kind: "table",
          headers: ["Per 5-feddan farm", "EGP", "Note"],
          rows: [
            ["Package price to the farm", "92,700", "One quoted price, not a menu"],
            ["Paid to the fertilizer supplier", "66,000", "Inputs plus delivery"],
            ["Engineer visit, our cost", "1,000", "The farm is charged 2,000 for the visit"],
            ["Lab, our cost per sample", "400", "The farm is charged 700 per sample"],
            ["Profit per farm", "25,300", "Package price minus supplier, engineer and lab cost"],
            ["Break-even", "1.33 farms per month", "About 2 farms a month covers the team's fixed cost"],
          ],
        },
        {
          kind: "paragraph",
          text: "The per-unit prices behind those lines are the market prices the team set in December: 2,000 for an expert visit, 700 per soil sample, about 3,000 per ton of organic fertilizer at roughly 6 tons per feddan, and 2,200 for delivery. They are what the pilot exists to test. A pilot that confirms the 92,700 package and the 25,300 margin is viable at two farms a month; a pilot that finds a different input specification or a different supplier price changes the model, which is why the plan has a decision gate instead of a forecast.",
        },
        {
          kind: "hurdle",
          title: "The model's real risk is cash, not margin",
          problem:
            "The farm pays 92,700 up front but we pay the fertilizer supplier about 66,000 before delivery. A pilot that signs farms faster than it collects, or collects late, runs out of cash while looking profitable on paper. This is the kind of problem a margin table hides completely.",
          solution:
            "We wrote it down as an open decision instead of pretending it was solved: either the customer pays before we buy, or the pilot holds a working-capital buffer inside the 250K. It is the first thing I would settle before signing a single pilot farm, and it is on the plan as a gate, not a footnote.",
        },
        {
          kind: "paragraph",
          text: "The ask is EGP 250,000 for a four-month pilot, split across four lines (135K, 50K, 40K and 25K) in the deck. The pilot goal is written on the slide in plain words: test the price, test the delivery cost, test real demand. It is not a break-even promise, and we removed the three-year projection that implied one, because it showed cumulative losses of about 770K against a 250K ask and no committee reads that as a plan.",
        },
        {
          kind: "list",
          items: [
            "Deliberately out of scope: our own lab, our own fertilizer production, storage, full-time staff, a native mobile app.",
            "Kept in scope: sample intake, lab report tracking, engineer review and approval, input supply, follow-up.",
            "The scope cut is a business decision, not a technical one: every excluded line was a cost the pilot could not carry.",
          ],
        },
      ],
    },
    {
      id: "validation",
      label: "04 // Validation",
      title: "Fifteen Interviews, and What They Do Not Prove",
      blocks: [
        {
          kind: "paragraph",
          text: "The team’s field work was done in the target area before the pitch: 15 farmers and producers across West Minya and the Qattara area, covering 275 feddan in total, with typical holdings of 5 to 10 feddan and a few plots of up to 200 feddan shared among about ten people. Each conversation covered how they choose fertilizer today, what a lab test would be worth to them, and whether they would pay for a managed service. The prototype was shown in those conversations, so the questions were about a service they could see, not a description.",
        },
        {
          kind: "list",
          items: [
            "What the interviews did prove: the problem is real, the current advice is distrusted, and every one of the 15 asked to continue with the service when it opens.",
            "What they did not prove: willingness to pay the package price, retention across a season, or demand beyond this group. Interest is cheap; a paid order is evidence.",
            "Known bias: the sample is small, it came through one member's professional network, and the people who agreed to talk are not a random draw of the district.",
            "How we reported it: as 15 interviews and 275 feddan of coverage, with zero sales stated openly. We removed the \"0 completed, EGP 0\" scoreboard from the slide because it read as failure rather than as a pre-launch state, but we never replaced it with a claim we could not support.",
          ],
        },
        {
          kind: "paragraph",
          text: "The deck's validation slide therefore shows only what exists: the interviews, the coverage, and a working prototype anyone can open. That restraint was a decision, and it is the one I would defend hardest in a room of judges, because the fastest way to lose a panel is a number they can check.",
        },
      ],
    },
    {
      id: "project-management",
      label: "05 // Project Management",
      title: "A 7/10 Business Plan Is Not an Execution Plan",
      intro:
        "The most useful piece of feedback in the whole project was a trainer's review that scored our business plan 7/10 and then explained exactly what was missing.",
      blocks: [
        {
          kind: "paragraph",
          text: "Her verdict: an excellent business plan that is not yet an execution-ready project management plan. A business plan says what the project is. A management plan says who delivers what, by when, with which budget, and what happens when it goes wrong. She scored risks, schedule and resources at 6/10 and stakeholders at 5/10, and listed seven gaps: a detailed work breakdown structure, a Gantt chart with a critical path, a RACI matrix, a stakeholder plan, the missing financial inputs (service prices, lab quotes, supplier costs, capital), a quantified risk assessment (probability times impact), and measurable success criteria.",
        },
        {
          kind: "table",
          headers: ["Gap she named", "What the revised plan (v2.0) put in its place"],
          rows: [
            ["Work breakdown", "Three-level WBS with a dictionary entry per work package"],
            ["Schedule", "A 12-week schedule with milestones and a preliminary critical path"],
            ["Responsibilities", "A RACI matrix across the four team roles"],
            ["Stakeholders", "A stakeholder plan covering farms, the lab, the supplier, the programme and the panel"],
            ["Financial inputs", "Service prices, lab and supplier costs, and capital needs, with the break-even method stated instead of a number we could not defend"],
            ["Risk", "A risk register scored by probability and impact, with an owner and a response per risk"],
            ["Success criteria", "Measurable pilot criteria instead of adjectives"],
          ],
        },
        {
          kind: "paragraph",
          text: "The plan itself is shaped as a 12-week pilot, not a permanent operation: a project charter, hybrid governance, and three decision gates where the team either continues or stops. Week 4 checks readiness, week 8 checks performance, week 12 decides viability, and each gate ends in GO, REVISE or STOP. Quality is not a separate section: the six product gates (G1 to G6) are the delivery checkpoints, so the plan and the software measure the same thing.",
        },
        {
          kind: "paragraph",
          text: "What the repository holds now is the plan as a set of working documents rather than one file. Six artifacts that had been tables inside the plan stand on their own in 02_Planning: a stakeholder analysis with a power and interest grid and a communication matrix, a three-level work breakdown structure, a WBS dictionary with cost, resources and assumptions for every package, a schedule with a Phase B baseline, a budget tied to the WBS, and a risk management plan. Taking them out of the document exposed three contradictions the single file had hidden: a Gantt chart labelled as a 12-week pilot but dated to the finished Phase A, three activity durations that disagreed between the WBS dictionary and the critical path, and a compliance map that marked the stakeholder analysis as closed when it was a six-row table inside another document. The pack corrects all three, and the compliance map carries the correction note and its date.",
        },
        {
          kind: "cta",
          title: "The planning pack, artifact by artifact",
          text: "The six standalone documents and the corrected Phase B Gantt sit in 02_Planning on the repository, next to the project plan and the risk register they came from.",
          href: "https://github.com/abdulrahman-sameh-dev/SONBOL/tree/main/02_Planning",
          label: "Open 02_Planning",
          meta: "6 standalone artifacts · Phase B Gantt",
        },
        {
          kind: "hurdle",
          title: "Turning feedback into a plan, not an apology",
          problem:
            "The first instinct after a 7/10 review is to rewrite the document with more headings. That produces a longer plan with the same gaps, and a panel that asks about the critical path still gets a blank look.",
          solution:
            "We rebuilt the plan around the seven gaps, one artifact each, and made the gates the place where the plan is actually used. The plan stopped being a submission and became the thing that told us whether week 8 was going well.",
        },
        {
          kind: "list",
          items: [
            "What I took from it as a developer: a scope without a work breakdown and a risk register is a wish. I now write those before code, not after.",
            "What it changed in the pitch: the ask stopped being a round number and became four budget lines tied to four months of work.",
            "What it did not fix: the plan is only as good as the numbers behind it. The prices arrived late, so the cost section states a method and a break-even instead of a full budget, and that gap is still open.",
          ],
        },
      ],
    },
    {
      id: "delivery",
      label: "06 // Delivery Under Deadline",
      title: "Six Weeks, Four Artifacts, One Hard Rule",
      blocks: [
        {
          kind: "paragraph",
          text: "The project ran on a course calendar with fixed hand-in dates, which is where the project management becomes visible rather than theoretical. Four artifacts had to exist and agree with each other: a 16-slide pitch deck, a 3-minute explainer video, a working prototype, and the revised project management plan. The deck and the video had to carry the same numbers as the financial model, because a judge who spots 28 farms in the video and 8 in the deck stops listening. That is exactly what happened when the pilot numbers changed: the video had to be re-cut and re-narrated to match the deck.",
        },
        {
          kind: "table",
          headers: ["Artifact", "What it is", "Who it was for"],
          rows: [
            ["Pitch deck v23", "16 slides: problem, customer story, prototype walkthrough, business model canvas, market, competitors, pilot economics, financials, the ask, team", "The panel, then the programme"],
            ["Explainer video", "About 3 minutes, English voiceover, Arabic captions, real prototype screen recordings, light Sonbol identity", "Programme submission and the panel"],
            ["Working prototype", "Next.js and PostgreSQL app, live on Vercel, with a fictional demo case", "Judges, farmers in interviews, the team"],
            ["Project management plan v2.0", "12-week pilot plan: charter, WBS, schedule, gates, risk register, RACI", "The trainer's review and the final discussion"],
            ["Final panel deck", "16 slides presented on 7 December 2026, with the remaining slides held as backup; the same numbers as the pack", "The DEPI final panel"],
          ],
        },
        {
          kind: "hurdle",
          title: "Forty-eight hours to a demo that actually works",
          problem:
            "The older business plan implied a much larger system: supplier scoring, input batches, invoices, payments, a mobile app, AI features. With the pitch two days away, building any of it meant finishing none of it.",
          solution:
            "I cut the product to the four services the interviews validated, plus one simple order record for resold fertilizer, and deferred everything else by name. A small system that runs beats a large one that is described, and the panel could open the running system on their phones.",
        },
        {
          kind: "paragraph",
          text: "The handover was deliberately boring: one folder, a read-me image in Arabic and English that tells the reader to open the PDF first, then the video, then the PowerPoint (with a note on installing the Anton font), and file names that carry their version. The last version of the deck and the video are the ones that were submitted.",
        },
        {
          kind: "paragraph",
          text: "The last deadline was the final panel on 7 December 2026. The team presented a 16-slide cut of the deck and kept the remaining slides as backup for questions. My part was the gates, the prototype, the status slide and the ask, and I ran the live demo myself in case the site or the room's network failed.",
        },
      ],
    },
    {
      id: "product",
      label: "07 // The Product",
      title: "One App, Two Audiences, One Invariant",
      intro:
        "The service's whole credibility rests on one claim: a qualified engineer stands behind every recommendation. The software enforces it.",
      blocks: [
        {
          kind: "paragraph",
          text: "A single Next.js application serves both audiences on one Postgres schema. The public side has no farmer accounts at all: a farmer, or a field agent on their behalf, submits a request and gets a tracking code plus a shareable status link. The private side is a role-based back office where staff move each case through the gate pipeline, with every transition written to an audit log. Local development runs on embedded PGlite so a teammate can run the app with no setup; production uses Neon serverless Postgres. Data access is raw SQL migrations by choice: the schema is small, the queries are explicit, and there is no ORM to misconfigure under deadline.",
        },
        {
          kind: "table",
          headers: ["Layer", "Decision"],
          rows: [
            ["Public flow", "Request form, tracking code, status page at /s/<token>, share/copy/WhatsApp, printable PDF receipt with QR"],
            ["Back office", "Role-based (admin, ops, field, engineer): case pipeline, KPI page, CSV export, user management"],
            ["Data model", "14 tables: users, farms, plots, cases, case_gates, samples, lab_reports, recommendations, follow_ups, issues, product_orders, farm_requests, audit_log, schema_migrations"],
            ["Migrations", "Plain SQL files applied by a small runner; PGlite locally, DATABASE_URL for Neon"],
            ["Demo path", "/demo renders a clearly labelled fictional case, so anyone can walk the flow without touching real farm data"],
            ["Tests", "12 automated tests across 4 suites: the gates, the full G1 to G6 flow, public requests, and admin guards"],
            ["Languages", "English default with an Arabic RTL toggle"],
          ],
        },
        {
          kind: "paragraph",
          text: "Every case moves through six gates: G1 sample accepted, G2 lab report accepted, G3 recommendation approved, G4 product accepted, G5 order released, G6 case closed. Gates are pure functions over a case snapshot with no database access, which makes them cheap to test exhaustively. G3 is the hard rule: a recommendation cannot pass unless all seven required sections are written, the case has a verified lab report, and the approving engineer is not the person who wrote it. Independent review is a database-backed invariant, not a team policy.",
        },
        {
          kind: "code",
          title: "G3, engineer approval (src/lib/gates.ts, strings translated)",
          lang: "ts",
          code: gateG3Ts,
        },
        {
          kind: "hurdle",
          title: "Farmers will not create accounts",
          problem:
            "The target users have limited connectivity, older phones, and no reason to remember a password for a service they use a few times a season. A sign-up wall would quietly kill adoption, and it would have killed the live demo.",
          solution:
            "Identity is a tracking code, not an account. Submitting a request returns a code and a status link that works for anyone holding it, with one-tap WhatsApp share and a printable receipt a field agent can hand over on paper.",
        },
      ],
    },
    {
      id: "pitch",
      label: "08 // The Pitch",
      title: "Sixteen Slides and Three Minutes",
      blocks: [
        {
          kind: "paragraph",
          text: "The deck opens with the customer rather than the technology: a young graduate, Karim, who is about to spend a season's money on fertilizer and has no reliable way to know what his soil needs. The prototype walkthrough comes early, on slides 4 to 6, because the working product is the strongest thing the team had. The business model canvas is the team's own, pasted as designed, and the competitor slide is a chart rather than a table so it can be read from the back of a room before anyone speaks.",
        },
        {
          kind: "paragraph",
          text: "The video is a different job: about three minutes, English voiceover, Arabic captions, and real screen recordings of the prototype instead of animated slides. It carries the same numbers as the deck, states the pilot goal (test the price, the delivery cost and real demand) on screen, and keeps to the light cream, green and gold identity of the product rather than a dark tech look. It exists because a panel that reads a deck for the first time in the room remembers nothing, and a programme that receives a folder needs something that plays by itself.",
        },
        {
          kind: "list",
          items: [
            "The three decisions I would defend in the room: cutting the system to four services, owning no lab or factory, and refusing to give farmers accounts.",
            "The two decisions I would present as trade-offs, not wins: the 500K feddan beachhead rests on team research, and the package price is a hypothesis the pilot is meant to test.",
            "The panel's known questions, prepared in advance: the work breakdown and critical path, the top three risks, how the team resolved disagreements, and the biggest mistake.",
            "The narrative I built for the final discussion: one-sentence problem and result, constraints in numbers, my role and what was not mine, three decisions with the alternatives I rejected, cost and trade-offs, results including what did not happen, what I would do differently, and one lesson.",
          ],
        },
      ],
    },
    {
      id: "artifacts",
      label: "09 // Artifacts",
      title: "The Deck, Slide by Slide",
      intro:
        "Selected slides from the 16-slide pitch deck that went to the programme. Four slides are left out on purpose: the cover and the team slide carry teammates' names, the market slide carries a figure the team could not independently verify, and the financial slides carry supplier costs that are still commercial assumptions.",
      blocks: [
        {
          kind: "images",
          items: [
            {
              src: "/assets/sonbol/sonbol-deck-02.webp",
              alt: "Slide 2: the customer story, a young graduate with 5 feddan who wants to farm with science",
              caption: "Slide 02 · The customer story, marked on the slide as fictional",
            },
            {
              src: "/assets/sonbol/sonbol-deck-03.webp",
              alt: "Slide 3: one service covering soil test, engineer recommendation, organic supply and follow-up",
              caption: "Slide 03 · One service, four steps, no lab or factory of our own",
            },
            {
              src: "/assets/sonbol/sonbol-deck-04.webp",
              alt: "Slide 4: prototype screens for the farmer request form and status link",
              caption: "Slide 04 · Prototype, farmer side: request, tracking code, status link",
            },
            {
              src: "/assets/sonbol/sonbol-deck-05.webp",
              alt: "Slide 5: back-office dashboard and engineer approval screen",
              caption: "Slide 05 · Prototype, team side: the back office and the engineer approval screen",
            },
            {
              src: "/assets/sonbol/sonbol-deck-06.webp",
              alt: "Slide 6: the six gates G1 to G6 enforced by the software",
              caption: "Slide 06 · The six gates, enforced by the software rather than by memory",
            },
            {
              src: "/assets/sonbol/sonbol-deck-09.webp",
              alt: "Slide 9: the business model canvas",
              caption: "Slide 09 · The team's business model canvas",
            },
            {
              src: "/assets/sonbol/sonbol-deck-10.webp",
              alt: "Slide 10: validation, 15 interviews and a working prototype",
              caption: "Slide 10 · Validation: 15 interviews, 275 feddan, labelled as interest not paid demand",
            },
            {
              src: "/assets/sonbol/sonbol-deck-15.webp",
              alt: "Slide 15: key milestones for the first four months",
              caption: "Slide 15 · The first four months, as milestones",
            },
          ],
        },
        {
          kind: "paragraph",
          text: "The deck and the video were submitted together with a read-me that set the reading order (PDF first, then the video, then the PowerPoint with its font note). The prototype screens on slides 4 to 6 are real screenshots filled with test data, not mockups.",
        },
      ],
    },
    {
      id: "outcome",
      label: "10 // Outcome & Limits",
      title: "What Shipped, and What Did Not",
      blocks: [
        {
          kind: "table",
          headers: ["Shipped", "Not shipped"],
          rows: [
            ["Working prototype, live, with a fictional demo case", "Any paying customer or signed pilot farm"],
            ["16-slide pitch deck and 3-minute explainer video, submitted in their final versions", "A finished pilot: the 8 to 10 farms are a plan, not a result"],
            ["A 12-week project management plan, plus six standalone artifacts: stakeholder analysis, WBS, WBS dictionary, schedule, budget and risk management plan", "Independent verification of the market figures"],
            ["15 field interviews across 275 feddan", "A tested price: the package is a hypothesis"],
            ["A course pitch on 28 November 2026 and the final panel on 7 December 2026, both with the prototype behind a QR code", "A pilot start date and a budget split across the WBS, both still the team's decisions"],
            ["The corrected planning pack on the repository (commit ee29845, 8 December 2026)", "A final narration recording for the video, which the team may re-record"],
          ],
        },
        {
          kind: "paragraph",
          text: "The honest read of the outcome: the team produced a coherent venture package that a panel could interrogate, and a piece of software that does what the pitch says it does. The next real step is not more slides, it is one paid farm. Everything in the model should be treated as wrong until a farmer transfers money and an engineer delivers a recommendation through the app.",
        },
        {
          kind: "paragraph",
          text: "The project is closed for now. The plan is complete and the prototype runs, but the pilot has not started, and two decisions stay with the team: when Phase B begins (the schedule assumes 4 January) and how the 250,000 splits across the work packages.",
        },
        {
          kind: "list",
          items: [
            "If the pilot proceeds: settle the payment sequence before signing farms, integrate one lab's real report intake, and price per feddan as well as per package.",
            "If it does not: the reusable assets are the gate model, the interview method, and a worked example of turning a trainer's review into an execution plan.",
          ],
        },
      ],
    },
    {
      id: "lessons",
      label: "11 // What I Learned",
      title: "Five Things I Would Carry Into the Next Venture",
      blocks: [
        {
          kind: "list",
          items: [
            "Validation is a number you can defend, not a feeling in the room. Fifteen conversations are worth more than a market size you cannot source, and both are worth less than one paid order.",
            "Scope is the cheapest form of funding. Cutting the lab, the factory, payments and the mobile app is what made a real product exist on pitch day.",
            "A business plan and a project plan are different documents. The 7/10 review taught me more than the pitch did, because it named the seven artifacts I had skipped.",
            "Trust claims belong in code. \"An engineer approves every recommendation\" means nothing until the software makes the alternative impossible.",
            "Cash flow kills small ventures faster than margin does. A profitable package that pays the supplier before the customer pays us is a plan to run out of money politely.",
          ],
        },
      ],
    },
  ],
};
