import Link from "next/link";
import { Icon } from "@/components/admin/Icon";
import { PageHead } from "@/components/admin/PageHead";
import { Chart } from "@/components/admin/Chart";
import { Score } from "@/components/admin/Score";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { readLeads } from "@/lib/leads";
import { activeOffer, longDate } from "@/lib/pricing";
import { readGoogle } from "@/lib/google";
import { readCrm } from "@/lib/crm";
import { isPaid, readPayments } from "@/lib/payments";
import { getReport } from "@/lib/seo/audit";
import { addUp, lastDays, showCall, showEvent, showTime, statuses } from "@/lib/show";
import { databaseInUse } from "@/lib/database";
import { readJson } from "@/lib/store";

/** A list with a thin bar behind each number, so the biggest stands out. */
const Top = ({ title, list, none }) => {
  const most = Math.max(1, ...list.map(([, count]) => count));
  return (
    <section className="panel">
      <h2>{title}</h2>
      {list.length ? (
        <ul className="meters">
          {list.slice(0, 7).map(([name, count]) => (
            <li key={name}>
              <span className="name">{name}</span>
              <span>{count.toLocaleString("en-US")}</span>
              <i aria-hidden="true">
                <b style={{ width: `${(count / most) * 100}%` }} />
              </i>
            </li>
          ))}
        </ul>
      ) : (
        <p className="hint">{none}</p>
      )}
    </section>
  );
};

/** The day of a moment, like the days in the visit numbers. */
const dayOf = (time) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date(time));

const month = 30 * 24 * 60 * 60 * 1000;

/** How a number compares with the 30 days before. */
const Change = ({ now, before }) =>
  now === before ? (
    "Same as the 30 days before"
  ) : (
    <>
      <b className={now > before ? "up" : "down"}>
        {now > before ? "↑" : "↓"} {Math.abs(now - before).toLocaleString("en-US")}
      </b>{" "}
      {now > before ? "more" : "fewer"} than before
    </>
  );

/** The last 30 days as a thin line. The numbers themselves are in the chart below it. */
function Spark({ values }) {
  const top = Math.max(1, ...values);
  const points = values.map(
    (value, index) =>
      `${((index / (values.length - 1)) * 100).toFixed(1)},${(26 - (value / top) * 24).toFixed(1)}`,
  );
  return (
    <svg className="spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points.join(" ")} />
    </svg>
  );
}

/** One number: what it is, how much, and what it means. The whole card opens its screen. */
const Tile = ({ href, icon, name, value, about, spark }) => {
  const inside = (
    <>
      <span className="tile-top">
        <i>
          <Icon name={icon} size={20} />
        </i>
        {name}
      </span>
      <span className="tile-row">
        <strong>{value}</strong>
        {spark?.some(Boolean) && <Spark values={spark} />}
      </span>
      <small>{about}</small>
    </>
  );
  return href ? <Link href={href}>{inside}</Link> : <div>{inside}</div>;
};

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const quick = [
  ["/admin/content", "text", "Change page text"],
  ["/admin/blog/edit", "rows", "Write a blog post"],
  ["/admin/content/settings", "tag", "Change prices"],
  ["/admin/content/industries?item=new", "grid", "Add an industry page"],
  ["/admin/videos", "video", "Add a testimonial video"],
  ["/admin/images", "image", "Upload a picture"],
];

const Todo = ({ list }) => (
  <ul className="todo">
    {list.map(([text, href, urgent]) => (
      <li key={text}>
        <Link href={href}>
          <i className={urgent ? "urgent" : ""} aria-hidden="true" />
          <span>
            {urgent && <span className="unseen">Important: </span>}
            {text}
          </span>
          <Icon name="next" size={16} />
        </Link>
      </li>
    ))}
  </ul>
);

export default async function OverviewPage() {
  await requireAdmin();
  const [content, data, report, stats, crm, orders, google] = await Promise.all([
    getContent(),
    readLeads(),
    getReport(),
    readJson("stats", { days: {}, missing: {} }),
    readCrm(),
    readPayments(),
    readGoogle(),
  ]);
  const { settings, seo, stories } = content;
  const both = lastDays(stats, 60);
  const days = both.slice(30);
  const total = (key, list = days) => list.reduce((sum, day) => sum + day[key], 0);
  const now = Date.now();
  const madeIn = (from, to) =>
    data.leads.filter(({ created }) => now - new Date(created) >= from && now - new Date(created) < to)
      .length;
  const paid = orders.filter((record) => isPaid(record) && now - new Date(record.payment.paid) < month);
  const byStatus = statuses.map(([key, name]) => [
    key,
    name,
    data.leads.filter((lead) => lead.status === key).length,
  ]);
  const calls = data.bookings
    .filter((item) => !item.cancelled && new Date(item.start) > now)
    .sort((a, b) => a.start.localeCompare(b.start));
  const toFix = report.pages.reduce(
    (sum, page) => sum + page.checks.filter((item) => item.level === "bad").length,
    0,
  );
  const missing = Object.entries(stats.missing).filter(
    ([path]) => !content.redirects.some((item) => item.from === path),
  );
  const offer = activeOffer(settings);
  /** Things to do once, before and around going live: [done, text, address]. */
  const setup = [
    [!!databaseInUse(), "Connect your database", "/admin/database"],
    [crm.on, "Connect your CRM, so customers can pay online", "/admin/payments"],
    [!!google.key && !!google.site, "Connect Google Search Console", "/admin/seo/google"],
    [!!(seo.googleAnalytics || seo.tagManager), "Add Google Analytics", "/admin/seo/codes"],
    [!!seo.shareImage, "Add a picture for shared links", "/admin/seo/settings"],
    [
      stories.every((story) => story.approved),
      "Replace the placeholder client stories",
      "/admin/content/stories",
    ],
    [!content.notice.on, "Take away the preview note at the top", "/admin/content/notice"],
    [!report.hidden, "Show the website in Google when you launch", "/admin/seo/settings"],
  ];
  const left = setup.filter(([done]) => !done);
  const todo = [
    content.status.closed && [
      "The website is closed to visitors. Open it again.",
      "/admin/content/status",
      true,
    ],
    !report.at && ["Run the first site check, so every page gets a score.", "/admin/seo/audit"],
    toFix > 0 && [`Fix ${toFix} search ${toFix === 1 ? "problem" : "problems"}.`, "/admin/seo/audit", true],
    missing.length > 0 && [
      `${missing.length} missing ${missing.length === 1 ? "address was" : "addresses were"} visited. Redirect them.`,
      "/admin/seo/redirects",
    ],
    settings.offer.on &&
      !offer && ["The offer has ended. Set a new end date or turn it off.", "/admin/content/settings"],
  ].filter(Boolean);
  const leadsOn = days.map(({ date }) => data.leads.filter(({ created }) => dayOf(created) === date).length);
  const hour = Number(
    new Date()
      .toLocaleTimeString("en-US", { timeZone: "America/Chicago", hour: "2-digit", hourCycle: "h23" })
      .slice(0, 2),
  );
  const sources = addUp(days.map((day) => day.sources));
  return (
    <>
      <PageHead
        title={hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}
        actions={
          <Link className="button main" href="/admin/leads">
            <Icon name="people" /> See your leads
          </Link>
        }
      >
        {new Date().toLocaleDateString("en-US", { timeZone: "America/Chicago", dateStyle: "full" })}. Here is
        how your website is doing.
      </PageHead>
      <div className="tiles">
        <Tile
          icon="screen"
          name="Visits, 30 days"
          value={total("visits").toLocaleString("en-US")}
          about={<Change now={total("visits")} before={total("visits", both.slice(0, 30))} />}
          spark={days.map((day) => day.visits)}
        />
        <Tile
          href="/admin/leads"
          icon="people"
          name="New leads, 30 days"
          value={madeIn(0, month)}
          about={<Change now={madeIn(0, month)} before={madeIn(month, 2 * month)} />}
          spark={leadsOn}
        />
        <Tile
          href="/admin/payments"
          icon="card"
          name="Paid online, 30 days"
          value={(paid.reduce((sum, item) => sum + item.amount, 0) / 100).toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          })}
          about={
            crm.on
              ? `${paid.length} ${paid.length === 1 ? "payment" : "payments"}`
              : "Online payments are off"
          }
        />
        <Tile
          href="/admin/seo/audit"
          icon="search"
          name="SEO score"
          value={report.at ? <Score value={report.score} /> : "Not checked"}
          about={report.at ? `Checked ${showTime(report.at)}` : "Run the site check"}
        />
      </div>
      <nav className="quick" aria-label="Shortcuts">
        {quick.map(([href, icon, name]) => (
          <Link key={href} href={href}>
            <Icon name={icon} size={20} />
            <span>{name}</span>
          </Link>
        ))}
      </nav>
      <div className="wide-and-side">
        <section className="panel">
          <div className="head">
            <h2>Page views a day</h2>
            <p className="hint">{total("views").toLocaleString("en-US")} in the last 30 days</p>
          </div>
          <Chart days={days.map(({ date, name, views, visits }) => ({ date, name, views, visits }))} />
        </section>
        <section className="panel">
          <h2>Needs your attention {todo.length > 0 && <span className="tag">{todo.length}</span>}</h2>
          {todo.length ? (
            <Todo list={todo} />
          ) : (
            <p className="all-done">
              <Icon name="check" size={20} /> Nothing needs you now.
            </p>
          )}
          {offer && (
            <p className="hint">
              “{offer.name}” runs until {longDate(offer.end)}.
            </p>
          )}
        </section>
      </div>
      <div className="wide-and-side">
        <section className="panel">
          <div className="head">
            <h2>Newest leads</h2>
            {data.leads.length > 0 && <Link href="/admin/leads">All leads</Link>}
          </div>
          {data.leads.length ? (
            <table className="rows people">
              <tbody>
                {[...data.leads]
                  .sort((a, b) => b.updated.localeCompare(a.updated))
                  .slice(0, 5)
                  .map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <span className="face" aria-hidden="true">
                          {initials(lead.name)}
                        </span>
                      </td>
                      <td className="wide-cell">
                        <Link className="whole" href={`/admin/leads/${lead.id}`}>
                          {lead.name}
                        </Link>
                        <small>
                          {showEvent(lead.events.at(-1))}, {showTime(lead.updated)}
                        </small>
                      </td>
                      <td>
                        <span className={`tag ${lead.status}`}>
                          {statuses.find(([key]) => key === lead.status)[1]}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : (
            <p className="hint">No leads yet. Every form sent on the website shows up here.</p>
          )}
          <ul className="stages" aria-label="All leads by status">
            {byStatus.map(([key, name, count]) => (
              <li key={key}>
                <Link href={`/admin/leads?status=${key}`}>
                  <strong>{count}</strong>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {left.length > 0 ? (
          <section className="panel">
            <div className="head">
              <h2>Get ready to go live</h2>
              <p className="hint">
                {setup.length - left.length} of {setup.length} done
              </p>
            </div>
            <div className="meter" aria-hidden="true">
              <i style={{ transform: `scaleX(${1 - left.length / setup.length})` }} />
            </div>
            <Todo list={left.slice(0, 5).map(([, text, href]) => [text, href])} />
            {left.length > 5 && (
              <details>
                <summary>Show {left.length - 5} more</summary>
                <Todo list={left.slice(5).map(([, text, href]) => [text, href])} />
              </details>
            )}
          </section>
        ) : (
          <Top title="Where visits start, 30 days" list={sources} none="No visits yet." />
        )}
      </div>
      <div className="thirds">
        <section className="panel">
          <div className="head">
            <h2>Calls coming up</h2>
            <Link href="/admin/bookings">All bookings</Link>
          </div>
          {calls.length ? (
            <ul className="calls">
              {calls.slice(0, 4).map((call) => (
                <li key={call.id ?? call.start}>
                  <Icon name="calendar" size={20} />
                  <span>{showCall(call.start)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="hint">No calls booked. New bookings from the website show here.</p>
          )}
        </section>
        <Top
          title="Most viewed pages, 30 days"
          list={addUp(days.map((day) => day.pages))}
          none="No views yet."
        />
        {left.length > 0 && <Top title="Where visits start, 30 days" list={sources} none="No visits yet." />}
      </div>
    </>
  );
}
