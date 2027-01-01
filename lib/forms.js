/**
 * Every form, calculator and the booking calendar: fields, format and who gets the emails.
 * What the dashboard saves under Forms is laid over this.
 */
const field = (id, label, changes) => ({
  id,
  // Empty for the fields the website knows. Fields added in the dashboard have one of `kinds`.
  kind: "",
  label,
  help: "",
  show: true,
  required: true,
  choices: "",
  ...changes,
});
const optional = { required: false };
const hidden = { show: false, required: false };

const name = field("name", "Your name");
const email = field("email", "Email");
const phone = field("phone", "Phone");

const form = (title, subject, fields, changes) => ({
  name: title,
  alerts: true,
  // Empty means the usual addresses: "Email for alerts".
  emails: [],
  subject,
  fields,
  heading: "",
  intro: "",
  columns: "1",
  ...changes,
});

const freeTool = (title, subject, heading) =>
  form(title, subject, [name, email, field("phone", "Phone", optional), field("company", "Company", hidden)], {
    heading,
    button: "Email it to me",
  });

export const forms = {
  contact: form(
    "Contact form",
    "New message from {name}",
    [
      name,
      email,
      field("phone", "Phone", optional),
      field("company", "Company", hidden),
      field("message", "How can we help?"),
    ],
    {
      button: "Send message",
      thanks: "Thanks. We have your message and will reply in business hours.",
    },
  ),
  qualify: form(
    "Find your plan",
    "{name} looked for a plan that fits",
    [name, field("company", "Company", optional), email, phone],
    { heading: "Where should we send your plan?", button: "Show my plan" },
  ),
  order: form(
    "Order form",
    "New order {order} from {name}",
    [field("company", "Business name"), name, email, phone, field("zip", "Business ZIP code")],
    {
      heading: "Tell us about your business",
      intro: "No account to create. We need all of these.",
      button: "Continue",
    },
  ),
  value: form(
    "Value calculator",
    "{name} used the value calculator",
    [name, email, field("phone", "Phone", hidden), field("company", "Company", hidden)],
    {
      heading: "Now see what it costs",
      intro:
        "How many new calls you need, what the ads cost and our fee. We’ll show you here and email you a copy.",
      button: "Show me what it costs",
    },
  ),
  grow: form(
    "Calculator for messages",
    "{name} used the calculator for messages",
    [name, phone, email, field("company", "Company", hidden)],
    {
      heading: "Where should we send your plan?",
      intro: "You’ll see the package that fits you on the next screen.",
      button: "Show my plan",
    },
  ),
  "missed-calls": freeTool(
    "Missed call calculator",
    "{name} used the missed call calculator",
    "Get the fix plan and a call-back script",
  ),
  scorecard: freeTool(
    "Website scorecard",
    "{name} used the website scorecard",
    "Get every problem, in order",
  ),
  "lsa-check": freeTool(
    "Google eligibility check",
    "{name} used the Google eligibility check",
    "Get your checklist by email",
  ),
  booking: form(
    "Calendly and bookings",
    "{name} booked a call",
    [name, email, phone, field("company", "Company", hidden)],
    { heading: "Pick a time for your call" },
  ),
};

const always = ["name", "email"];

/** What stays the same: where a form is, its group of words, and the fields it can’t do without. */
export const formFacts = {
  contact: {
    part: "Forms",
    where: "Contact page and your own pages",
    view: "/contact#write",
    words: "Message form",
    always,
  },
  qualify: {
    part: "Forms",
    where: "The page with questions about their business",
    view: "/find-your-plan",
    words: "Find your plan",
    always,
  },
  order: {
    part: "Forms",
    where: "Every order page",
    view: "/buy/growth",
    words: "Order form",
    always: [...always, "company", "phone", "zip"],
  },
  value: {
    part: "Calculators",
    where: "Home, services, tools and industry pages",
    view: "/calculator",
    words: "Value calculator",
    always,
  },
  grow: {
    part: "Calculators",
    where: "The page for people who message you",
    view: "/go/grow",
    words: "Calculator for messages",
    always,
  },
  "missed-calls": {
    part: "Calculators",
    where: "Free tools",
    view: "/tools/missed-calls",
    words: "Free tools",
    always,
  },
  scorecard: { part: "Calculators", where: "Free tools", view: "/tools/scorecard", words: "Free tools", always },
  "lsa-check": { part: "Calculators", where: "Free tools", view: "/tools/lsa-check", words: "Free tools", always },
  booking: {
    part: "Booking",
    where: "Contact page, home page and after the other forms",
    view: "/contact",
    words: "Booking calendar",
    always: [...always, "phone"],
  },
};

/** The free tools ask for an optional phone number in a step of its own. */
export const freeTools = ["missed-calls", "scorecard", "lsa-check"];

/** Kinds of fields that can be added in the dashboard. */
export const kinds = [
  ["text", "Short text"],
  ["long", "Long text"],
  ["choice", "Choose one from a list"],
  ["tick", "Tick box"],
];
export const mostOwnFields = 15;

/**
 * The fields of one form in their saved order. Fields of the website can be moved and hidden but never lost,
 * and the ones a form can't do without always show.
 */
export function wholeFields(id, saved) {
  const original = forms[id].fields;
  const seen = new Set();
  const fields = [];
  let own = 0;
  for (const item of saved) {
    const known = original.find((entry) => entry.id === item.id);
    const isOwn =
      /^own-[a-z0-9]{4,20}$/.test(item.id) && kinds.some(([kind]) => kind === item.kind) && own < mostOwnFields;
    if (seen.has(item.id) || !(known || isOwn)) continue;
    seen.add(item.id);
    if (!known) own++;
    const fixed = formFacts[id].always.includes(item.id) ? { show: true, required: true } : {};
    fields.push({ ...item, ...(known ? { kind: "", choices: "" } : {}), ...fixed });
  }
  return [...fields, ...original.filter((item) => !seen.has(item.id))];
}

/** What the browser of a visitor may see. Email addresses stay on the server. */
export const publicForms = (all) =>
  Object.fromEntries(
    Object.entries(all).map(([id, { heading, intro, columns, button, thanks, fields }]) => [
      id,
      { heading, intro, columns, button, thanks, fields: fields.filter((item) => item.show) },
    ]),
  );

/** A dash at the start could be read as an option by the mail program of the server. */
export const isEmail = (text) => /^(?!-)[^\s<>()[\]\\,;:"@]+@[^\s<>()[\]\\,;:"@]+\.[^\s<>()[\]\\,;:"@]+$/.test(text);
