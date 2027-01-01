/** What the dashboard can change about a heading. An empty choice keeps the original. */
export const levels = [
  ["h1", "H1, main heading"],
  ["h2", "H2, heading"],
  ["h3", "H3, small heading"],
  ["h4", "H4"],
  ["h5", "H5"],
  ["h6", "H6"],
  ["text", "Plain text, not a heading"],
];

/** Key, name and size. Sizes shrink on small screens. */
export const sizes = [
  ["xs", "Extra small, 20 px", "20px"],
  ["s", "Small, 28 px", "clamp(23px, 2.4vw, 28px)"],
  ["m", "Medium, 40 px", "clamp(28px, 3.3vw, 40px)"],
  ["l", "Large, 54 px", "clamp(34px, 4.4vw, 54px)"],
  ["xl", "Extra large, 74 px", "clamp(42px, 5.8vw, 74px)"],
  ["xxl", "Huge, 100 px", "clamp(46px, 7vw, 100px)"],
];

export const aligns = [
  ["left", "Left"],
  ["center", "Center"],
  ["right", "Right"],
];

const choices = { level: levels, size: sizes, align: aligns };

/** Keeps only choices that exist, and only headings where something was chosen. */
export function cleanHeadings(value) {
  const clean = {};
  for (const [key, look] of Object.entries(value && typeof value === "object" ? value : {}).slice(0, 200)) {
    if (!/^\w{1,80}$/.test(key) || key === "__proto__") continue;
    const kept = Object.entries(choices).flatMap(([name, list]) =>
      list.some(([id]) => id === look?.[name]) ? [[name, look[name]]] : [],
    );
    if (kept.length) clean[key] = Object.fromEntries(kept);
  }
  return clean;
}

/** The style of a chosen size and side. */
export const headingStyle = ({ size, align }) => ({
  ...(size ? { fontSize: sizes.find(([id]) => id === size)?.[2] } : {}),
  ...(align
    ? {
        textAlign: align,
        marginLeft: align === "left" ? 0 : "auto",
        marginRight: align === "right" ? 0 : "auto",
      }
    : {}),
});

/** Headings whose text comes from somewhere else, such as the name of a plan. */
export const otherHeadings = {
  industry: {
    mainHeading: "Main heading of every industry page",
    wantHeading: "“What they want more of” heading",
  },
  industries: { groupNames: "Names of the industry groups" },
  service: {
    mainHeading: "Service name at the top of the page",
    moreHeadings: "Headings above the drawings",
  },
  services: { groupNames: "Names of the service groups", serviceNames: "Names of the services" },
  tool: { mainHeading: "Name of the tool at the top of the page" },
  plans: { promisePoints: "Points of our promise" },
  planCards: { planNames: "Names of the plans", offerName: "Name of the offer" },
  freeChecks: { checkTitles: "Names of the free checks" },
  easySteps: { stepTitles: "Names of the steps" },
  adCaseStudies: { companyNames: "Names of the companies" },
};
