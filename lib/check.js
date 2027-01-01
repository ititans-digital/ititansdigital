import { isAddress } from "@/lib/address";
import { conform } from "@/lib/conform";
import { defaults } from "@/lib/defaults";
import { buttonShapes, fonts, unreadable } from "@/lib/design";
import { choicesOf } from "@/lib/form-check";
import { isEmail, wholeFields } from "@/lib/forms";
import { aligns, levels, sizes } from "@/lib/headings";
import { backgrounds, blockKinds } from "@/lib/own-pages";
import { wholeLayout } from "@/lib/page-sections";
import { phoneScreens } from "@/lib/sections";

export const reserved = [
  "about",
  "admin",
  "api",
  "blog",
  "buy",
  "calculator",
  "checklist",
  "contact",
  "find-your-plan",
  "fonts",
  "go",
  "industries",
  "media",
  "pay",
  "plans",
  "privacy",
  "qualify",
  "results",
  "services",
  "terms",
  "tools",
  "booking",
];

const isSlug = (text) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(text) && text.length <= 80;
const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));

const growingLists = ["industries", "services", "stories", "ownPages"];

/** Lists whose items other parts of the site rely on keep the same items in the same order. */
function keepItems(original, value) {
  if (Array.isArray(original)) {
    if (original[0]?.id) {
      return original.map((item) => {
        const found = value.find((entry) => entry.id === item.id);
        return found ? keepItems(item, found) : item;
      });
    }
    return value;
  }
  if (original && typeof original === "object") {
    return Object.fromEntries(
      Object.entries(original).map(([key, item]) => [key, keepItems(item, value[key])]),
    );
  }
  return value;
}

function checkOwnPage(page, problem) {
  for (const part of [page, ...page.blocks]) {
    for (const [name, list] of [
      ["headingLevel", levels],
      ["headingSize", sizes],
      ["headingAlign", aligns],
    ])
      if (part[name] && !list.some(([id]) => id === part[name]))
        problem(`${page.name}: choose the heading from the list.`);
    if (!Object.hasOwn(backgrounds, part.background)) problem(`${page.name}: choose a background.`);
    if (!!part.button !== !!part.buttonTo)
      problem(`${page.name}: a button needs both its text and an address.`);
    if (part.buttonTo && !isAddress(part.buttonTo))
      problem(`${page.name}: “${part.buttonTo}” must start with / or https://.`);
    if (part.picture && !isAddress(part.picture)) problem(`${page.name}: the picture needs an address.`);
    if (part.picture && !part.pictureText)
      problem(`${page.name}: say what the picture shows, for people who can’t see it.`);
  }
  if (page.blocks.some((block) => ["faq", "stories"].includes(block.kind) && !block.heading))
    problem(`${page.name}: questions and client stories need a heading.`);
  if (page.blocks.some((block) => !blockKinds.some(([kind]) => kind === block.kind)))
    problem(`${page.name}: choose what each block is.`);
}

function checkList(key, list, content, problem) {
  const seen = new Set();
  for (const item of list) {
    const name = item.nav ?? item.name ?? item.id;
    if (!isSlug(item.id))
      problem(`${name || "New item"}: the address may only have small letters, numbers and dashes.`);
    if (seen.has(item.id)) problem(`Two items use the address “${item.id}”.`);
    seen.add(item.id);
    const needed = {
      industries: ["nav", "who", "h1"],
      services: ["name", "gain", "what"],
      stories: [],
      ownPages: ["name", "heading"],
    }[key];
    for (const field of needed) if (!item[field].trim()) problem(`${name || item.id}: fill in “${field}”.`);
    const others = { industries: content.ownPages, ownPages: content.industries }[key];
    if (others && (reserved.includes(item.id) || others.some((entry) => entry.id === item.id)))
      problem(`The address “${item.id}” is already used by another page.`);
    if (key === "ownPages") checkOwnPage(item, problem);
    if (key === "industries") {
      if (!content.industryGroups.some((group) => group.id === item.group))
        problem(`${name}: choose a group.`);
      if (item.leadCost != null && !(item.leadCost > 0))
        problem(`${name}: lead cost must be above 0, or empty.`);
      if (item.jobValue != null && !(item.jobValue > 0))
        problem(`${name}: job value must be above 0, or empty.`);
      if (item.jobRate != null && !(item.jobRate > 0 && item.jobRate <= 100))
        problem(`${name}: job rate must be from 1 to 100, or empty.`);
    }
    if (key === "services") {
      if (!content.serviceGroups.some((group) => group.id === item.group))
        problem(`${name}: choose a group.`);
      if (item.plan && !content.settings.plans.some((plan) => plan.id === item.plan))
        problem(`${name}: choose a plan.`);
      if (!phoneScreens.includes(item.phone)) problem(`${name}: choose a phone drawing.`);
    }
    if (key === "stories") {
      for (const field of ["video", "poster"])
        if (item[field] && !isAddress(item[field])) problem(`${name}: “${field}” needs a web address.`);
      if (item.youtube && !/^[\w-]{6,20}$/.test(item.youtube))
        problem(`${name}: “youtube” needs only the video’s id, such as dQw4w9WgXcQ.`);
    }
  }
  if (key === "stories" && !list.length) problem("Keep at least one story.");
}

function checkForm(id, form, problem) {
  form.fields = wholeFields(id, form.fields);
  form.emails = [...new Set(form.emails.filter(Boolean).map((email) => email.toLowerCase()))];
  if (!form.name) problem("Enter a name for this form.");
  for (const email of form.emails) if (!isEmail(email)) problem(`“${email}” isn’t a real email address.`);
  if (form.emails.length > 10) problem("Choose at most 10 email addresses.");
  if (!form.subject) problem("Enter a subject for the email.");
  for (const [found, word] of form.subject.matchAll(/\{(\w+)\}/g))
    if (!["name", "form", "order"].includes(word))
      problem(`${found} can’t be used in the subject. Use {name}, {form} or {order}.`);
  if (defaults[`form.${id}`].heading && !form.heading) problem("Enter a heading.");
  if (!["1", "2"].includes(form.columns)) problem("Choose a layout for the fields.");
  if ("button" in form && !form.button) problem("Enter a text for the button.");
  if ("thanks" in form && !form.thanks) problem("Enter the message people see after sending.");
  for (const field of form.fields) {
    if (!field.label) problem("Every field needs a name.");
    if (field.kind === "choice" && choicesOf(field).length < 2)
      problem(`“${field.label}” needs at least two choices, one on each line.`);
  }
}

const checks = {
  site(site, problem) {
    if (!site.name.trim()) problem("Enter the company name.");
    if (site.phone.replace(/\D/g, "").length < 10) problem("Enter a full phone number.");
    if (site.map && !/^https:\/\/[^\s<>"]+$/.test(site.map))
      problem("The map address must start with https://, or be empty.");
    if (!/^\S+@\S+\.\S+$/.test(site.email)) problem("Enter a real email address.");
    try {
      if (!/^https?:$/.test(new URL(site.url).protocol)) throw 0;
    } catch {
      problem("The website address must look like https://ititansdigital.com.");
    }
  },
  settings(settings, problem) {
    const { booking, offer, plans } = settings;
    if (!settings.alertEmail.split(/[\s,;]+/).every((item) => !item || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item)))
      problem("“Email for alerts” must be an email address, or a few with commas between them.");
    plans.forEach((plan, index) => {
      if (!plan.name.trim()) problem("Every plan needs a name.");
      if (!(plan.fee > 0 && plan.minSpend > 0 && plan.leads > 0 && plan.lowMax > 0))
        problem(`${plan.name}: prices and leads must be above 0.`);
      if (index && plan.minSpend < plans[index - 1].minSpend)
        problem(`${plan.name}: the lowest ad spend can’t be less than the plan before it.`);
    });
    if (!(settings.baseMinimum > 0)) problem("The lowest ad spend must be above 0.");
    if (!(settings.promiseShare > 0 && settings.promiseShare <= 100))
      problem("Promise share must be from 1 to 100.");
    if (!(offer.percent >= 0 && offer.percent <= 90)) problem("The offer must be from 0 to 90 percent.");
    if (!(Number.isInteger(offer.months) && offer.months >= 1)) problem("Offer months must be 1 or more.");
    if (offer.on && !isDate(offer.end)) problem("Choose the day the offer ends.");
    if (offer.start && !isDate(offer.start)) problem("The day the offer starts isn’t a real date.");
    if (offer.plans.some((id) => !plans.some((plan) => plan.id === id)))
      problem("The offer lists a plan that doesn’t exist.");
    if (!(booking.openHour >= 0 && booking.openHour < booking.closeHour && booking.closeHour <= 24))
      problem("Booking hours must open before they close, from 0 to 24.");
    if (!(Number.isInteger(booking.minutes) && booking.minutes >= 10 && booking.minutes <= 240))
      problem("A call must be from 10 to 240 minutes.");
    if (booking.calendly && !/^https:\/\/calendly\.com\/[\w./-]+$/.test(booking.calendly))
      problem("The Calendly address must look like https://calendly.com/your-name/meeting, or be empty.");
    if (!booking.closedDates.every(isDate)) problem("Every closed day must be a real date.");
  },
  navigation(navigation, problem) {
    for (const list of [navigation.menu, navigation.tools, navigation.company])
      for (const [address, name] of list)
        if (!isAddress(address) || !name.trim())
          problem(`“${name || address || "New link"}” needs a name and an address such as /plans.`);
    if (!(navigation.industriesShown >= 0)) problem("The number of industries shown must be 0 or more.");
  },
  design(design, problem) {
    for (const key of ["logo", "logoLight", "icon", "appleIcon"])
      if (!isAddress(design[key]) || design[key].startsWith("#"))
        problem("Every logo and icon needs a picture address.");
    if (!(design.logoWidth >= 60 && design.logoWidth <= 260))
      problem("The logo in the header must be from 60 to 260 wide.");
    if (Object.values(design.colors).some((color) => !/^#[0-9a-f]{6}$/i.test(color)))
      return problem("Write every color as # and six letters or numbers, such as #480066.");
    unreadable(design.colors).forEach(problem);
    if (!fonts.some(([id]) => id === design.headFont) || !fonts.some(([id]) => id === design.bodyFont))
      problem("Choose a font from the list.");
    if (!buttonShapes.some(([id]) => id === design.buttonShape)) problem("Choose a button shape.");
    if (design.css.includes("<")) problem("The extra CSS can’t have the character <.");
    if (design.css.split("{").length !== design.css.split("}").length)
      problem("The extra CSS has a { without a } (or the other way round).");
  },
  layouts(layouts, problem) {
    for (const [page, rows] of Object.entries(layouts)) {
      layouts[page] = wholeLayout(page, rows);
      if (!layouts[page].some(([, shown]) => shown)) problem("Keep at least one section on every page.");
    }
  },
  status(status, problem) {
    if (!status.heading) problem("Enter a heading for the closed page.");
  },
  wording(rows, problem) {
    const holes = (text) => (text.match(/\{\d\}/g) ?? []).sort().join(" ");
    for (const [from, to] of rows) {
      if (!from || !to) problem(`“${from}” can’t be empty.`);
      if (holes(from) !== holes(to))
        problem(`“${from}”: keep ${holes(from) || "it without braces"}. The website fills that in.`);
    }
  },
  planFeatures(groups, problem) {
    for (const group of groups)
      for (const [name, from] of group.items)
        if (!name.trim() || ![0, 1, 2, 3].includes(from))
          problem(`“${name || "New feature"}” needs a name and a starting plan.`);
  },
  redirects(list, problem) {
    const starts = list.map((item) => item.from);
    for (const { from, to } of list) {
      if (!/^\/(?![/\\])[^\s?#<>"\\]*$/.test(from) || from === "/")
        problem(`“${from}”: the old address must start with / and have no ? or #.`);
      if (/^\/(admin|api|_next|media)(\/|$)/.test(from)) problem(`“${from}” can’t be redirected.`);
      if (!isAddress(to) || to.startsWith("#"))
        problem(`“${to}”: the new address must start with / or https://.`);
      if (starts.includes(to.split(/[?#]/)[0]))
        problem(`“${from}” goes to an address that is redirected too.`);
    }
    if (new Set(starts).size < starts.length) problem("The same old address is listed twice.");
  },
  seo(seo, problem) {
    const forms = [
      ["googleAnalytics", /^G-[A-Z0-9]{4,20}$/, "Google Analytics ID looks like G-ABC123DEF4."],
      ["tagManager", /^GTM-[A-Z0-9]{4,20}$/, "Tag Manager ID looks like GTM-ABC123."],
      ["metaPixel", /^\d{6,20}$/, "Meta pixel ID is only numbers."],
      ["googleVerification", /^[\w-]{10,100}$/, "Paste only the code from Google’s tag, not the whole tag."],
      ["bingVerification", /^[\w-]{10,100}$/, "Paste only the code from Bing’s tag, not the whole tag."],
    ];
    for (const [key, form, message] of forms) if (seo[key] && !form.test(seo[key])) problem(message);
    const { patterns, snippets, business } = seo;
    if (!/\{(who|name)\}/.test(patterns.industryTitle))
      problem("The industry title needs {who} or {name}, or every page gets the same title.");
    if (!patterns.serviceTitle.includes("{name}")) problem("The service title needs {name}.");
    if (!patterns.home) problem("Enter a title for the home page.");
    for (const [key, words] of Object.entries({
      home: ["company"],
      serviceTitle: ["name"],
      serviceDescription: ["name", "gain", "what"],
      industryTitle: ["who", "name"],
      industryDescription: ["who", "name", "heading", "intro"],
    }))
      for (const [found, word] of patterns[key].matchAll(/\{(\w+)\}/g))
        if (!words.includes(word))
          problem(`${found} can’t be used there. Use ${words.map((item) => `{${item}}`).join(", ")}.`);
    if (!["", "none", "standard", "large"].includes(snippets.imagePreview)) problem("Choose a picture size.");
    for (const key of ["maxSnippet", "maxVideo"])
      if (!(Number.isInteger(snippets[key]) && snippets[key] >= -1))
        problem("Result limits must be -1 (no limit), 0 or a whole number.");
    if (seo.xHandle && !/^@\w{1,15}$/.test(seo.xHandle)) problem("The X name looks like @yourname.");
    for (const [name, content] of seo.metaTags)
      if (
        !/^[A-Za-z][\w:.-]{1,60}$/.test(name) ||
        !content ||
        /^(robots|googlebot|description|viewport|theme-color|twitter:.*|og:.*|google-site-verification|msvalidate\.01)$/i.test(
          name,
        )
      )
        problem(
          `Extra tag “${name || "new"}”: enter a name and content. Titles, robots and Google or Bing codes have their own fields.`,
        );
    const inRange = (text, limit) => text !== "" && Math.abs(Number(text)) <= limit;
    if (!!business.latitude !== !!business.longitude)
      problem("Enter both latitude and longitude, or neither.");
    if (business.latitude && !(inRange(business.latitude, 90) && inRange(business.longitude, 180)))
      problem("Latitude and longitude must be numbers, such as 33.1507 and -96.8236.");
    if (
      business.openingHours &&
      !/^(Mo|Tu|We|Th|Fr|Sa|Su)([-,](Mo|Tu|We|Th|Fr|Sa|Su))* \d{2}:\d{2}-\d{2}:\d{2}$/.test(
        business.openingHours,
      )
    )
      problem("Opening hours look like Mo-Fr 09:00-17:00.");
    if (!/^[A-Za-z]{3,60}$/.test(seo.business.type)) problem("Choose a business type.");
    if (seo.shareImage && !isAddress(seo.shareImage)) problem("The sharing picture needs an address.");
    if (seo.business.logo && !isAddress(seo.business.logo)) problem("The logo needs an address.");
    if (!seo.business.profiles.every((item) => /^https:\/\/[^\s<>"]+$/.test(item)))
      problem("Every profile must be a full address that starts with https://.");
  },
};

const trimmed = (value) => {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(trimmed);
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, trimmed(item)]));
  return value;
};

/** Makes a value safe to save. `problems` are messages for the person editing. */
export function checkSection(key, value, content) {
  const original = defaults[key];
  let clean = conform(original, value, key);
  // Kept as typed: these texts start with a space.
  const { titleEnding, patterns } = clean;
  clean = trimmed(clean);
  if (key === "seo") {
    clean.titleEnding = titleEnding;
    clean.patterns.serviceMore = patterns.serviceMore;
    clean.patterns.industryMore = patterns.industryMore;
  }
  const { headings } = clean;
  // Fields of forms can be moved and added. wholeFields() looks after them.
  const isForm = key.startsWith("form.");
  if (!growingLists.includes(key) && !isForm) clean = keepItems(original, clean);
  if (headings) clean.headings = headings;
  const problems = [];
  const problem = (message) => problems.push(message);
  if (growingLists.includes(key)) checkList(key, clean, content, problem);
  if (isForm) checkForm(key.slice(5), clean, problem);
  checks[key]?.(clean, problem);
  return { value: clean, problems: [...new Set(problems)].slice(0, 8) };
}

const pageTexts = {
  title: 300,
  description: 1000,
  canonical: 500,
  image: 500,
  keyword: 100,
  shareTitle: 300,
  shareDescription: 1000,
  schema: 20000,
};

/** Search settings of one page. Empty fields are left out, so the default shows. */
export function checkPage(value) {
  const problems = [];
  const clean = {};
  for (const [key, length] of Object.entries(pageTexts)) {
    const text = typeof value?.[key] === "string" ? value[key].trim().slice(0, length) : "";
    if (text) clean[key] = text;
  }
  for (const key of ["noindex", "nofollow", "sitemap", "nosnippet", "noSchema"])
    if (typeof value?.[key] === "boolean") clean[key] = value[key];
  for (const key of ["canonical", "image"])
    if (clean[key] && (!isAddress(clean[key]) || clean[key].startsWith("#")))
      problems.push(
        `The ${key === "image" ? "sharing picture" : "main address"} must start with / or https://.`,
      );
  if (clean.schema) {
    try {
      const schema = JSON.parse(clean.schema);
      if (!schema || typeof schema !== "object") throw 0;
    } catch {
      problems.push("The extra search markup isn’t valid JSON. Paste it without the <script> tag.");
    }
  }
  return { value: clean, problems };
}
