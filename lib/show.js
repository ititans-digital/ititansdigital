/** How dates and leads are written in the dashboard. All times are Central, like the booking hours. */
const timeZone = "America/Chicago";

export const showTime = (value) =>
  new Date(value).toLocaleString("en-US", { timeZone, dateStyle: "medium", timeStyle: "short" });

export const showCall = (value) =>
  new Date(value).toLocaleString("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

export const statuses = [
  ["new", "New"],
  ["contacted", "Contacted"],
  ["qualified", "Good fit"],
  ["won", "Won"],
  ["lost", "Lost"],
];

const kinds = {
  qualify: "Looked for a plan that fits",
  contact: "Sent a message",
  notify: "Asked to stay on the list",
  phone: "Added a phone number",
  booking: "Booked a call",
  calendly: "Booked a call on Calendly",
  order: "Placed an order",
};

const tools = {
  value: "Used the value calculator",
  grow: "Used the calculator for messages",
  "lsa-check": "Used the Google eligibility check",
  "missed-calls": "Used the missed call calculator",
  scorecard: "Used the website scorecard",
};

export const showEvent = (event) =>
  event.type === "tool" ? (tools[event.form] ?? tools[event.tool] ?? "Used a free tool") : (kinds[event.type] ?? event.type);

/** What visitors fill in, as it shows with a lead and in emails. */
export const answerNames = {
  trade: "Kind of business",
  jobs: "Jobs wanted a month",
  budget: "Ad budget a month ($)",
  missed: "Missed calls in 10",
  team: "Team size",
  zip: "ZIP code",
  jobValue: "Value of a job ($)",
  company: "Company",
  adSpend: "Ad spend a month ($)",
  leadsPromised: "Leads promised",
  dueToday: "Due today ($)",
  regularFee: "Regular fee ($)",
};

/** Where the payment of an order stands. */
export function showPayment({ payment }) {
  if (!payment) return "Not paid";
  if (payment.status === "paid") return `Paid ${showTime(payment.paid)}`;
  if (payment.status === "refunded") return "Refunded";
  if (payment.status === "canceled") return "Canceled, not paid";
  if (payment.status === "wrong") return "The amount or order number doesn’t match: check it in the CRM";
  return "Opened the payment page, not paid";
}

/** The last `count` days, oldest first, with their views. */
export function lastDays(stats, count) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date());
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(`${today}T12:00:00Z`);
    day.setUTCDate(day.getUTCDate() - (count - 1 - index));
    const date = day.toISOString().slice(0, 10);
    return {
      date,
      name: day.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric" }),
      views: stats.days[date]?.views ?? 0,
      visits: stats.days[date]?.visits ?? 0,
      pages: stats.days[date]?.pages ?? {},
      sources: stats.days[date]?.sources ?? {},
    };
  });
}

/** Adds up counts of several days: [["/plans", 12], …], highest first. */
export function addUp(list) {
  const sum = {};
  for (const counts of list)
    for (const [key, count] of Object.entries(counts)) sum[key] = (sum[key] ?? 0) + count;
  return Object.entries(sum).sort((a, b) => b[1] - a[1]);
}
