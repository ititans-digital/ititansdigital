const sourcePrd = "Sales funnel PRD, Dec 2026";

const sourceLocal = "Industry average, LocaliQ search ads, 2026";

const source99 = "99 Calls, Q1 2026";

const sourceMedia = "Media Captain, Aug 2025";

/** Average cost per lead in dollars, by industry, with its source. */
export const leadCosts = {
  plumbing: [56.74, sourcePrd],
  hvac: [51, sourcePrd],
  roofing: [99.38, sourcePrd],
  electrical: [39, sourcePrd],
  landscaping: [40.77, sourcePrd],
  cleaning: [34.97, sourcePrd],
  "water-damage": [176.59, sourcePrd],
  "home-inspectors": [24.33, source99],
  "appliance-repair": [30.16, source99],
  painters: [30.46, source99],
  "carpet-cleaning": [32.13, source99],
  "junk-removal": [35, source99],
  "general-contractors": [50.17, source99],
  "real-estate-agents": [15.3, source99],
  "pet-grooming": [17.12, source99],
  fencing: [71, sourceMedia],
  handyman: [34, sourceMedia],
  locksmiths: [34, sourceMedia],
  "personal-injury-lawyers": [249, sourceMedia],
  "estate-lawyers": [45, sourceMedia],
  "pet-training": [30, sourceMedia],
  dentists: [72.97, sourceLocal],
  orthodontists: [72.97, sourceLocal],
  "child-care": [77.48, sourceLocal],
  "funeral-homes": [54.6, sourceLocal],
  storage: [93.69, sourceLocal],
};

/** The average for a whole group, for industries without their own cost. */
export const groupCosts = {
  home: [90.92, sourceLocal],
  legal: [131.63, sourceLocal],
  health: [67.36, sourceLocal],
  money: [74.44, sourceLocal],
  auto: [29.96, sourceLocal],
  beauty: [39.25, sourceLocal],
  wellness: [67.36, sourceLocal],
  learning: [77.48, sourceLocal],
  care: [31.5, sourceLocal],
  food: [30.57, sourceLocal],
  other: [54.6, sourceLocal],
};

/** Everything a business owner may want to change: plans, prices, offer dates, booking hours. */
export const settings = {
  plans: [
    {
      id: "basic",
      name: "Basic",
      fee: 597,
      minSpend: 1e3,
      spendText: "$1,000",
      leads: 40,
      lowMax: 30,
      fit: "Owner-led, or a crew of up to 2. You want steady calls from Google.",
      tagline: "Get found on Google",
    },
    {
      id: "core",
      name: "Core",
      fee: 1197,
      minSpend: 1500,
      spendText: "$1,500 to $2,000",
      leads: 60,
      lowMax: 45,
      fit: "Team of 3 to 6. You want a website and more booked jobs.",
      tagline: "Found, chosen and booked",
    },
    {
      id: "growth",
      name: "Growth",
      fee: 1997,
      minSpend: 2500,
      spendText: "$2,500 to $5,000",
      leads: 80,
      lowMax: 60,
      fit: "Team of 7 or more. You’re ready for a lot more calls.",
      tagline: "Never miss a call",
    },
    {
      id: "full",
      name: "Full System",
      fee: 3397,
      minSpend: 5e3,
      spendText: "$5,000+",
      leads: 100,
      lowMax: 75,
      fit: "Several crews or locations, with office staff. You want us to do it all.",
      tagline: "Everything we do",
    },
  ],
  baseMinimum: 1e3,
  promiseShare: 50,
  inPersonMinimum: 2500,
  dfwZipPrefixes: ["750", "751", "752", "753", "760", "761", "762"],
  missedCallsForConcierge: 3,
  costsUpdated: "2026-12-28",
  roiApproved: false,
  offer: {
    on: true,
    name: "Christmas offer: 30% off every plan",
    percent: 30,
    months: 3,
    start: "",
    end: "2027-01-15",
    terms: "",
    plans: ["basic", "core", "growth", "full"],
  },
  booking: {
    calendly: "https://calendly.com/ameeque-pm-ititans/grow",
    openHour: 9,
    closeHour: 17,
    minutes: 30,
    closedDates: ["2027-01-01", "2027-05-31", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24"],
    repName: "",
    repEmail: "",
  },
  alertEmail: "grow@ititans.com",
  inPersonAlertEmails: "",
  postalAddress: "",
  adsRunning: false,
};

const other = {
  group: "other",
  id: "other",
  name: "Something else",
  cpl: null,
  promise: false,
  low: false,
  jobRate: null,
  jobValue: null,
  margin: null,
  source: "",
};

/** The kinds of business shown in forms, made from the industry pages. */
export const tradesFrom = (industries) => [
  ...industries.map((item) => ({
    group: item.group,
    ...(item.states.length ? { states: item.states } : {}),
    id: item.id,
    name: item.formName || item.nav,
    cpl: item.leadCost || null,
    promise: !!item.leadCost,
    low: item.lowPromise,
    jobRate: item.jobRate || null,
    jobValue: item.jobValue || null,
    margin: null,
    source: item.leadCostSource,
  })),
  other,
];
