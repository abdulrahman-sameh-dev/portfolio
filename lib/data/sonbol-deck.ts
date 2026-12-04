export type DeckSlide = {
  n: number;
  chapter: string;
  kicker: string;
  title: string;
  lead?: string;
  points?: { label: string; text: string }[];
  bullets?: string[];
  note?: string;
};

export const deckChapters = [
  { id: "customer", label: "01 · Customer" },
  { id: "service", label: "02 · Service" },
  { id: "product", label: "03 · Product" },
  { id: "business", label: "04 · Business" },
  { id: "evidence", label: "05 · Evidence" },
  { id: "plan", label: "06 · Plan" },
];

export const deckSlides: DeckSlide[] = [
  {
    n: 2,
    chapter: "customer",
    kicker: "The customer",
    title: "Kareem wants to farm with science",
    lead:
      "A young agriculture graduate takes on five feddan in West Minya. He knows compost helps. He does not know how much his soil needs, or which source to trust, and nobody nearby can read his soil or guide the dose and the timing.",
    points: [
      { label: "1 · The farm", text: "Five feddan, first season, money that cannot be spent twice." },
      { label: "2 · The intention", text: "Organic, but not how much or which product." },
      { label: "3 · The gap", text: "No expert, no soil test, no one to read the result." },
      { label: "4 · The request", text: "He asks Sonbol, on his phone, in minutes, with no app and no sign-up." },
      { label: "5 · The answer", text: "A lab test, engineer-approved advice, inputs from a known supplier, follow-up." },
    ],
    note: "Kareem is a fictional composite of the interviews, and the slide says so.",
  },
  {
    n: 3,
    chapter: "service",
    kicker: "The service",
    title: "One service takes the farm from soil test to follow-up",
    points: [
      { label: "01 · Soil test", text: "A field sample sent to an accredited external laboratory." },
      { label: "02 · Recommendation", text: "A qualified agricultural engineer reads the result against crop and irrigation." },
      { label: "03 · Organic supply", text: "Inputs with a known source, bought from qualified suppliers, resold rather than manufactured." },
      { label: "04 · Follow-up", text: "Monitoring and a farm record that survives the season." },
    ],
    note: "No fertiliser plant, no lab of our own, no food-waste processing. Analysis and advice are kept separate from selling inputs.",
  },
  {
    n: 7,
    chapter: "service",
    kicker: "The offer",
    title: "Three packages, each matched to what the farm needs",
    points: [
      { label: "1 · Analysis and advice", text: "Soil test, plus a recommendation read against crop and irrigation and approved by an engineer." },
      { label: "2 · Organic supply", text: "Inputs matched to the tested recommendation, with the supplier of every input documented." },
      { label: "3 · Follow-up and record", text: "Regular visits and a farm history kept across seasons." },
    ],
    note:
      "Planning prices, to be validated with farmers and suppliers: soil analysis 700 EGP per sample, expert field visit 2,000 EGP, organic compost about 3,000 EGP per ton at about 6 tons per feddan. The farmer can buy inputs from us or elsewhere; analysis is never tied to a sale.",
  },
  {
    n: 4,
    chapter: "product",
    kicker: "Prototype, farmer side",
    title: "A farmer requests a soil analysis from any phone",
    points: [
      { label: "No account", text: "Name, phone, village, area, crop, irrigation and the main concern. Two minutes." },
      { label: "A link to follow", text: "A tracking code, a status link, copy, WhatsApp share, and a PDF receipt with a QR code." },
      { label: "Two languages", text: "Arabic and English, on any phone, with no app install." },
    ],
  },
  {
    n: 5,
    chapter: "product",
    kicker: "Prototype, team side",
    title: "Requests land in a back office the farmer never sees",
    points: [
      { label: "Roles", text: "Admin, ops, field team and engineers each see only what they need." },
      { label: "Tracked from the field", text: "Each sample is recorded from collection to the lab report." },
      { label: "Engineer approves", text: "Only an engineer account can approve, and the preparer cannot approve their own work." },
    ],
  },
  {
    n: 6,
    chapter: "product",
    kicker: "The hard rule",
    title: "No recommendation reaches a farmer before an engineer approves it",
    points: [
      { label: "G1 · Sample accepted", text: "Identity and chain of custody confirmed." },
      { label: "G2 · Lab report accepted", text: "Right sample, tests complete, units checked." },
      { label: "G3 · Recommendation approved", text: "Engineer approval is mandatory and independent." },
      { label: "G4 · Product accepted", text: "Source and supplier documented." },
      { label: "G5 · Order released", text: "Only after G3 and G4." },
      { label: "G6 · Case closed", text: "History saved on the farm record." },
    ],
    note: "The six gates are enforced by the software, not by memory.",
  },
  {
    n: 9,
    chapter: "business",
    kicker: "Business model",
    title: "How the service creates and captures value",
    points: [
      { label: "Partners", text: "Accredited labs, agricultural engineers, organic input suppliers, delivery." },
      { label: "Activities", text: "Sampling, lab coordination, recommendations, supply, visits, farm records." },
      { label: "Value", text: "One place for testing, advice and trusted organic inputs, with follow-up." },
      { label: "Customers", text: "Smallholders, new reclamation land, small organic farms in West Minya." },
      { label: "Channels", text: "The Sonbol platform, field visits, WhatsApp Business, referrals." },
      { label: "Revenue", text: "Analysis and consultation fees, margin on inputs, later service packages." },
    ],
  },
  {
    n: 8,
    chapter: "business",
    kicker: "Market",
    title: "From all Egyptian farmland down to the first focus",
    lead:
      "Market sizing is on an area basis, because the team has no honest price-per-feddan figure yet. The TAM, SAM and West Minya figures come from the team's own study of the target area and none of them is independently verified.",
    points: [
      { label: "TAM", text: "10.5 million feddan of farmland in the team's market study. Area only, no EGP value claimed." },
      { label: "SAM", text: "1.5 million feddan in the national land-reclamation project, the land the service can reach." },
      { label: "First focus", text: "About 500,000 feddan in West Minya, including Qattara where the field work started." },
      { label: "SOM", text: "8 to 10 farms in the pilot, about 40 to 50 feddan at 5 feddan each." },
    ],
    note: "Year-one vision of 200,000 to 250,000 feddan is labelled a goal reachable through partnerships, not a forecast.",
  },
  {
    n: 13,
    chapter: "business",
    kicker: "Pilot economics",
    title: "One 5-feddan farm, as planning estimates",
    points: [
      { label: "Package", text: "92,700 EGP: 30 tons of compost, one soil test, one expert visit." },
      { label: "Cost", text: "67,400 EGP: supplier and transport, the engineer's cost and the lab's share." },
      { label: "Contribution", text: "25,300 EGP per farm, a 27.3% margin." },
      { label: "Break-even", text: "1.33 farms a month against 33,750 EGP of field operations cost, so two farms a month." },
    ],
    note: "Planning estimates, not verified. Prices are not yet validated with farmers and need written supplier quotes.",
  },
  {
    n: 14,
    chapter: "business",
    kicker: "The ask",
    title: "250,000 EGP for a four-month pilot that tests the model",
    points: [
      { label: "135,000 · Field operations", text: "Team and outreach for four months at 33,750 EGP a month." },
      { label: "50,000 · Tests and expert visits", text: "Seed soil tests and expert visits." },
      { label: "40,000 · Platform and setup", text: "App launch and sampling kits." },
      { label: "25,000 · Buffer", text: "Contingency for price shifts." },
    ],
    note: "Asset-light: compost is supplier-fulfilled, so no stock is held. All amounts are planning estimates and need written quotes.",
  },
  {
    n: 10,
    chapter: "evidence",
    kicker: "Validation",
    title: "15 interviews and a working prototype",
    points: [
      { label: "15 farmers", text: "Interviewed in the target area, covering 275 feddan in total." },
      { label: "What we heard", text: "All 15 asked for the service to continue." },
      { label: "What we built", text: "A working prototype, live, with a fictional demo case." },
      { label: "Next milestones", text: "Run the 8 to 10 farm pilot, turn interest into paying customers, sign lab and supplier partnerships, measure retention." },
    ],
    note: "Early validation is interest, not paid demand.",
  },
  {
    n: 12,
    chapter: "plan",
    kicker: "Team",
    title: "Four roles, no names",
    points: [
      { label: "Problem and research", text: "Problem study and goals, data collection through surveys, official data and published research." },
      { label: "Finance", text: "The financial plan and the pilot budget." },
      { label: "Marketing", text: "The marketing plan and customer acquisition." },
      { label: "Technology and delivery", text: "Scope, the quality model and the working prototype." },
    ],
    note: "The published version of this slide lists roles only, with teammates' names and employers removed.",
  },
  {
    n: 15,
    chapter: "plan",
    kicker: "Plan",
    title: "Key milestones for the first four months",
    bullets: [
      "Launch the website and the operational setup.",
      "Establish working relationships with soil labs and input suppliers.",
      "Serve 8 to 10 farms of about 5 feddan each.",
      "Validate pricing, delivery cost and demand.",
      "Build a repeatable operating model for West Minya and nearby areas.",
    ],
  },
];
