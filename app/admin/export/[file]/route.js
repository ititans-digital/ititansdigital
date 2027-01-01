import { isAdmin } from "@/lib/auth";
import { readSaved } from "@/lib/content";
import { readLeads } from "@/lib/leads";
import { getReport } from "@/lib/seo/audit";

/** Quotes a cell. A leading = + - @ gets a ' so a spreadsheet never runs it as a formula. */
const cell = (value) => {
  const text = String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};

const files = {
  "leads.csv": async () => {
    const { leads, bookings } = await readLeads();
    const rows = leads.map((lead) => {
      const last = lead.events.findLast((event) => event.answers)?.answers ?? {};
      const source = lead.events.find((event) => event.source)?.source ?? {};
      return [
        lead.created,
        lead.status,
        lead.name,
        lead.email,
        lead.phone,
        lead.textConsent ? "yes" : "no",
        last.company,
        last.trade,
        last.zip,
        lead.events
          .map((event) => event.order)
          .filter(Boolean)
          .join(" "),
        bookings.find((item) => item.lead === lead.id && !item.cancelled)?.start,
        source.utm_source ?? source.referrer,
        source.utm_campaign,
        lead.notes.map((note) => note.text).join(" | "),
        // Fields added under Forms
        lead.events
          .flatMap((event) => event.extra ?? [])
          .map(([label, value]) => `${label}: ${value}`)
          .join(" | "),
      ];
    });
    const names =
      "Created,Status,Name,Email,Phone,Texts allowed,Company,Business,ZIP,Orders,Call,Source,Campaign,Notes,Other answers";
    return ["\ufeff" + names, ...rows.map((row) => row.map(cell).join(","))].join("\r\n");
  },
  "seo.csv": async () => {
    const { pages } = await getReport();
    const names =
      "Address,Page,Kind,Title,Title length,Description,Description length,Search phrase,Hidden,Main address,Score,Words,Pages linking here,To improve";
    const rows = pages.map((page) => [
      page.path,
      page.label,
      page.type,
      page.title,
      page.title.length,
      page.description,
      page.description.length,
      page.keyword,
      page.noindex ? "yes" : "no",
      page.canonical,
      page.score,
      page.facts?.words,
      page.others.inbound,
      page.checks
        .filter((item) => item.level !== "good")
        .map((item) => item.label)
        .join(" | "),
    ]);
    return ["\ufeff" + names, ...rows.map((row) => row.map(cell).join(","))].join("\r\n");
  },
  "website.json": async () => JSON.stringify(await readSaved(), null, 2),
};

export async function GET(request, { params }) {
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const { file } = await params;
  if (!Object.hasOwn(files, file)) return new Response("Not found", { status: 404 });
  return new Response(await files[file](), {
    headers: {
      "content-type": file.endsWith("csv") ? "text/csv; charset=utf-8" : "application/json",
      "content-disposition": `attachment; filename="ititans-${file}"`,
      "cache-control": "no-store",
    },
  });
}
