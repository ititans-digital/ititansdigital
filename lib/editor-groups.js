import { otherHeadings } from "@/lib/headings";
import { pageSections } from "@/lib/page-sections";
import { textPlaces } from "@/lib/text-places";

/** Titles for the fields of a form, in the order they show: [title, fields, what it is about]. */
const groups = {
  settings: [
    ["Plans", ["plans"]],
    [
      "Our promise",
      ["baseMinimum", "promiseShare", "costsUpdated", "roiApproved", "missedCallsForConcierge"],
      "How the website works out the number of new calls you promise.",
    ],
    ["Offer", ["offer"]],
    ["Booking a call", ["booking"]],
    ["Meeting in person", ["inPersonMinimum", "dfwZipPrefixes", "inPersonAlertEmails"]],
    ["Other", ["alertEmail", "postalAddress", "adsRunning"]],
  ],
  site: [
    ["How customers reach you", ["phone", "email", "hours"]],
    ["Your company", ["name", "street", "place", "map", "url"]],
  ],
  navigation: [
    ["Menu at the top", ["menu", "servicesMenu", "allServices", "mainButton"]],
    [
      "Footer",
      [
        "industriesTitle",
        "industriesShown",
        "allIndustries",
        "toolsTitle",
        "tools",
        "companyTitle",
        "company",
      ],
    ],
  ],
  design: [
    ["Logo and icons", ["logo", "logoLight", "logoWidth", "icon", "appleIcon"]],
    ["Colors", ["colors"]],
    ["Fonts and buttons", ["headFont", "bodyFont", "buttonShape"]],
    ["For experts", ["css"]],
  ],
  industries: [
    ["Name and address", ["nav", "id", "group", "formName", "who"]],
    ["Text on the page", ["h1", "intro", "jobs", "busy", "extra"]],
    [
      "Numbers for the calculator and our promise",
      ["leadCost", "leadCostSource", "jobRate", "jobValue", "lowPromise", "states"],
    ],
  ],
  services: [
    ["Name and address", ["name", "id", "group", "plan", "phone", "featured"]],
    ["Text on the page", ["gain", "what", "steps", "needs", "when", "yes", "no"]],
    ["Questions and answers", ["faq"]],
  ],
  stories: [
    ["Who it is", ["name", "company", "city", "trade", "approved"]],
    ["Their story", ["before", "result", "services"]],
    ["Video", ["youtube", "video", "poster"]],
  ],
  ownPages: [
    ["Name and address", ["name", "id", "show"]],
    [
      "Top of the page",
      ["heading", "headingSize", "headingAlign", "intro", "button", "buttonTo", "background"],
    ],
    ["Blocks", ["blocks"]],
  ],
};

const isSimple = (value) => !value || typeof value !== "object";

/** Fields that belong together, for the form of a section. Fields nobody grouped still show, at the end. */
export function groupsOf(section, value) {
  const keys = Object.keys(value).filter((key) => key !== "headings");
  if (section.startsWith("copy.")) {
    const page = section.slice(5);
    const places = textPlaces[page] ?? {};
    const parts = pageSections[page]?.parts ?? [];
    const partOf = (key) => places[key]?.[0] ?? "";
    // Headings with their text somewhere else still have a level and a size.
    keys.push(...Object.keys(otherHeadings[page] ?? {}));
    const list = parts.map(([id, name]) => [name, keys.filter((key) => partOf(key) === id)]);
    const rest = keys.filter((key) => !parts.some(([id]) => id === partOf(key)));
    return [...list, [parts.length ? "Other text on the page" : "", rest]].filter(
      ([, names]) => names.length,
    );
  }
  const known = groups[section] ?? [];
  const used = new Set(known.flatMap(([, names]) => names));
  const rest = keys.filter((key) => !used.has(key));
  return [
    ...known.map(([title, names, about]) => [title, names.filter((key) => keys.includes(key)), about]),
    ["", rest.filter((key) => isSimple(value[key]))],
    ...rest.filter((key) => !isSimple(value[key])).map((key) => ["", [key]]),
  ].filter(([, names]) => names.length);
}

/** What each text of a page is: a heading, a button and so on. */
export const kindsOf = (section) =>
  Object.fromEntries(
    Object.entries(textPlaces[section.slice(5)] ?? {}).map(([key, [, kind]]) => [key, kind]),
  );
