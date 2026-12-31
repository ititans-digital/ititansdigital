import Link from "next/link";
import { chooseSite, disconnectSearchConsole, refreshGoogle } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { Chart } from "@/components/admin/Chart";
import { InspectForm, KeyFileForm } from "@/components/admin/GoogleForms";
import { PageHead } from "@/components/admin/PageHead";
import { CopyButton } from "@/components/admin/PayForms";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { countryName } from "@/lib/countries";
import { listSitemaps, listSites, readGoogle, searchNumbers } from "@/lib/google";
import { getPages } from "@/lib/seo/pages";
import { showTime } from "@/lib/show";

const day = 24 * 60 * 60 * 1000;
const periods = [
  [7, "7 days"],
  [28, "28 days"],
  [90, "3 months"],
  [480, "16 months"],
];
const tabs = [
  ["query", "Search words"],
  ["page", "Pages"],
  ["country", "Countries"],
  ["device", "Devices"],
  ["searchAppearance", "Kind of result"],
];
const filterNames = { query: "Search word", page: "Page", country: "Country", device: "Device" };

const whole = (value) => Math.round(value).toLocaleString("en-US");
const share = (value) => `${(value * 100).toFixed(1)}%`;
const place = (value) => (value ? value.toFixed(1) : "–");
const pathOf = (address) => {
  try {
    return decodeURI(new URL(address).pathname);
  } catch {
    return address;
  }
};
const sentence = (text) => {
  const words = text.replaceAll("_", " ").toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};
const showName = {
  query: (name) => name,
  page: pathOf,
  country: countryName,
  device: sentence,
  searchAppearance: sentence,
};

/** How a number changed. For a position, lower is better. */
function Change({ now, before, show, lower }) {
  if (before === undefined) return "In this period";
  const gap = now - before;
  if (show(Math.abs(gap)) === show(0)) return "Same as the period before";
  return (
    <>
      <b className={gap > 0 !== !!lower ? "up" : "down"}>
        {gap > 0 ? "↑" : "↓"} {show(Math.abs(gap))}
      </b>{" "}
      from the period before
    </>
  );
}

const Connect = ({ url }) => (
  <>
    <PageHead title="Search Console">
      See what people search on Google, how often they click, and where your pages rank. You connect it once.
    </PageHead>
    <section className="panel">
      <h2>1. Add the website to Search Console</h2>
      <p>
        Skip this if it is there already. Open{" "}
        <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer">
          Search Console
        </a>{" "}
        and add {url}. To prove it is yours, choose “HTML tag” and paste the code under{" "}
        <Link href="/admin/seo/codes">Codes and tracking</Link>. This works once the website is live.
      </p>
    </section>
    <section className="panel">
      <h2>2. Make a key in Google Cloud (free)</h2>
      <ol>
        <li>
          Open the{" "}
          <a
            href="https://console.cloud.google.com/apis/library/searchconsole.googleapis.com"
            target="_blank"
            rel="noreferrer"
          >
            Google Search Console API
          </a>
          , make a project if Google asks for one, and press Enable.
        </li>
        <li>
          Open{" "}
          <a
            href="https://console.cloud.google.com/iam-admin/serviceaccounts"
            target="_blank"
            rel="noreferrer"
          >
            Service accounts
          </a>
          , press Create service account, give it a name and press Done.
        </li>
        <li>Open the new account, then Keys, Add key, Create new key, JSON. Google downloads a file.</li>
      </ol>
    </section>
    <section className="panel">
      <h2>3. Choose the file here</h2>
      <KeyFileForm />
    </section>
  </>
);

const NoAccess = ({ email, problem }) => (
  <>
    <PageHead title="Search Console" tag={<span className="tag contacted">One step left</span>}>
      The key works. Now let it read your website.
    </PageHead>
    {problem && <p className="problems">{problem}</p>}
    <section className="panel">
      <h2>Add this email address in Search Console</h2>
      <p className="row">
        <code>{email}</code> <CopyButton text={email}>Copy</CopyButton>
      </p>
      <ol>
        <li>
          Open{" "}
          <a href="https://search.google.com/search-console/users" target="_blank" rel="noreferrer">
            Search Console, Settings, Users and permissions
          </a>
          .
        </li>
        <li>Press Add user, paste the address, choose Restricted, and press Add.</li>
      </ol>
      <p className="row">
        <ActionButton action={refreshGoogle} className="main" busyText="Asking Google…">
          I added it, check again
        </ActionButton>
      </p>
    </section>
    <section className="panel">
      <h2>Settings</h2>
      <KeyFileForm again />
    </section>
  </>
);

export default async function SearchConsolePage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [google, { site: company }] = await Promise.all([readGoogle(), getContent()]);
  if (!google.key) return <Connect url={company.url} />;
  const { sites = [], problem: closed } = await listSites();
  if (!google.site || (!closed && !sites.includes(google.site))) {
    if (!sites.length) return <NoAccess email={google.email} problem={closed} />;
    return (
      <>
        <PageHead title="Search Console">Which website do you want to see?</PageHead>
        <section className="panel">
          <p className="hint">None of these is {company.url}, the address under Company details.</p>
          {sites.map((name) => (
            <p key={name} className="row">
              <ActionButton action={chooseSite} values={[name]}>
                {name.replace("sc-domain:", "")}
              </ActionButton>
            </p>
          ))}
        </section>
      </>
    );
  }

  const count = periods.some(([days]) => days === Number(params.days)) ? Number(params.days) : 28;
  const tab = tabs.some(([key]) => key === params.tab) ? params.tab : "query";
  const filters = Object.fromEntries(
    Object.keys(filterNames)
      .filter((key) => typeof params[key] === "string" && params[key])
      .map((key) => [key, params[key].slice(0, 2000)]),
  );
  const find = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const link = (change) => {
    const all = { days: count === 28 ? "" : count, tab: tab === "query" ? "" : tab, ...filters, ...change };
    const query = new URLSearchParams(Object.entries(all).filter(([, value]) => value));
    return `/admin/seo/google${query.size ? `?${query}` : ""}`;
  };
  // Google's days are in Pacific time, and the last two or three aren't complete.
  const today = new Date(
    `${new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date())}T12:00:00Z`,
  ).getTime();
  const dateOf = (ago) => new Date(today - ago * day).toISOString().slice(0, 10);
  const now = { from: dateOf(count + 2), to: dateOf(3), filters };
  const earlier = { from: dateOf(2 * count + 2), to: dateOf(count + 3), filters };
  const hasEarlier = count < 480;
  const [sum, sumBefore, byDay, table, maps, pages] = await Promise.all([
    searchNumbers(now),
    hasEarlier ? searchNumbers(earlier) : { rows: [] },
    searchNumbers({ ...now, dimension: "date" }),
    searchNumbers({ ...now, dimension: tab }),
    listSitemaps(),
    getPages(),
  ]);
  const problem = closed ?? [sum, sumBefore, byDay, table, maps].find((item) => item.problem)?.problem;
  const zero = { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const total = sum.rows[0] ?? zero;
  const before = hasEarlier ? (sumBefore.rows[0] ?? zero) : undefined;
  const found = Object.fromEntries(byDay.rows.map((row) => [row.name, row]));
  const days = Array.from({ length: count }, (_, index) => {
    const date = dateOf(count + 2 - index);
    return {
      date,
      name: new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: "short",
        day: "numeric",
        ...(count > 90 ? { year: "numeric" } : {}),
      }),
      clicks: found[date]?.clicks ?? 0,
      impressions: found[date]?.impressions ?? 0,
    };
  });
  // Too many days for one bar each: show weeks.
  const size = count > 90 ? 7 : 1;
  const bars = Array.from({ length: Math.ceil(days.length / size) }, (_, index) => {
    const part = days.slice(index * size, (index + 1) * size);
    const add = (key) => part.reduce((sum, item) => sum + item[key], 0);
    return { ...part[0], clicks: add("clicks"), impressions: add("impressions") };
  });
  const show = showName[tab];
  const rows = table.rows.filter((row) => !find || show(row.name).toLowerCase().includes(find));
  const canOpen = tab !== "searchAppearance";
  return (
    <>
      <PageHead
        title="Search Console"
        tag={<span className="tag won">Connected</span>}
        actions={
          <ActionButton action={refreshGoogle} busyText="Asking Google…">
            Get the newest numbers
          </ActionButton>
        }
      >
        Google Search results of {google.site.replace("sc-domain:", "")}, {days[0].name} to {days.at(-1).name}
        . Google is two to three days behind.
      </PageHead>
      {problem && <p className="problems">{problem}</p>}
      <nav className="pills" aria-label="Period">
        {periods.map(([value, name]) => (
          <Link
            key={value}
            prefetch={false}
            href={link({ days: value === 28 ? "" : value })}
            aria-current={value === count ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      {Object.keys(filters).length > 0 && (
        <p className="row">
          {Object.entries(filters).map(([key, value]) => (
            <Link
              key={key}
              prefetch={false}
              className="button"
              href={link({ [key]: "" })}
              aria-label={`Remove: ${filterNames[key]}`}
            >
              {filterNames[key]}: {showName[key](value)} ✕
            </Link>
          ))}
        </p>
      )}
      <div className="tiles">
        {[
          ["Clicks", "clicks", whole, "People who came from Google"],
          ["Impressions", "impressions", whole, "Times you were shown"],
          ["Click rate", "ctr", share, "Clicks out of impressions"],
          ["Average position", "position", place, "1 is the top of Google", true],
        ].map(([name, key, format, about, lower]) => (
          <div key={key} title={about}>
            <span>{name}</span>
            <strong>{format(total[key])}</strong>
            <small>
              {lower && !(before?.position && total.position) ? (
                about
              ) : (
                <Change
                  now={total[key]}
                  before={before?.[key]}
                  show={format === place ? (value) => value.toFixed(1) : format}
                  lower={lower}
                />
              )}
            </small>
          </div>
        ))}
      </div>
      <div className="halves">
        {[
          ["Clicks", "clicks", "impressions"],
          ["Impressions", "impressions", "clicks"],
        ].map(([name, key, other]) => (
          <section key={key} className="panel">
            <h2>
              {name} a {size > 1 ? "week" : "day"}
            </h2>
            <Chart
              days={bars.map((item) => ({
                date: item.date,
                name: item.name,
                views: item[key],
                visits: item[other],
              }))}
              names={[key, other]}
            />
          </section>
        ))}
      </div>
      <h2 className="part">Details</h2>
      <nav className="tabs" aria-label="Details">
        {tabs.map(([key, name]) => (
          <Link
            key={key}
            prefetch={false}
            scroll={false}
            href={link({ tab: key === "query" ? "" : key })}
            aria-current={key === tab ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      {table.rows.length > 10 && (
        <form className="filters">
          {Object.entries({ days: count, tab, ...filters }).map(([key, value]) => (
            <input key={key} type="hidden" name={key} value={value} />
          ))}
          <input
            type="search"
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Find"
            aria-label="Find in this list"
          />
          <button>Find</button>
        </form>
      )}
      {rows.length ? (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{tabs.find(([key]) => key === tab)[1]}</th>
                <th scope="col">Clicks</th>
                <th scope="col">Impressions</th>
                <th scope="col">Click rate</th>
                <th scope="col">Position</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}>
                  <td className="wide-cell">
                    {canOpen ? (
                      <Link
                        prefetch={false}
                        href={link({ [tab]: row.name, tab: tab === "query" ? "page" : "" })}
                        title={tab === "query" ? "See the pages for these words" : "See the search words"}
                      >
                        {show(row.name)}
                      </Link>
                    ) : (
                      show(row.name)
                    )}
                  </td>
                  <td className="number">{whole(row.clicks)}</td>
                  <td className="number">{whole(row.impressions)}</td>
                  <td className="number">{share(row.ctr)}</td>
                  <td className="number">{place(row.position)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="panel">
          {find
            ? "Nothing in this list matches."
            : "No numbers from Google for this period yet. A new website needs a few days."}
        </p>
      )}
      <p className="hint">
        {table.rows.length >= 1000 && "The 1,000 biggest are listed. "}
        {tab === "query" && "Google leaves out rare search words, to protect people’s privacy."}
      </p>
      <section className="panel">
        <h2>Is a page in Google?</h2>
        <InspectForm pages={pages.map((page) => [page.path, page.label])} />
      </section>
      <section className="panel">
        <h2>Sitemaps</h2>
        {maps.sitemaps.length ? (
          <div className="inner-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Address</th>
                  <th scope="col">Pages sent</th>
                  <th scope="col">Errors</th>
                  <th scope="col">Warnings</th>
                  <th scope="col">Last read</th>
                </tr>
              </thead>
              <tbody>
                {maps.sitemaps.map((map) => (
                  <tr key={map.path}>
                    <td className="wide-cell">{map.path}</td>
                    <td className="number">
                      {whole(
                        (map.contents ?? []).reduce((sum, item) => sum + Number(item.submitted ?? 0), 0),
                      )}
                    </td>
                    <td className="number">{map.errors ?? 0}</td>
                    <td className="number">{map.warnings ?? 0}</td>
                    <td>{map.lastDownloaded ? showTime(map.lastDownloaded) : "Not yet"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>
            None yet. In Search Console, open Sitemaps and add{" "}
            <code>{new URL("/sitemap.xml", company.url).href}</code>.
          </p>
        )}
      </section>
      <section className="panel">
        <h2>Settings</h2>
        <p className="hint">
          Reads as <code>{google.email}</code>.
        </p>
        {sites.filter((name) => name !== google.site).length > 0 && (
          <p className="row">
            Show another website:{" "}
            {sites
              .filter((name) => name !== google.site)
              .map((name) => (
                <ActionButton key={name} action={chooseSite} values={[name]}>
                  {name.replace("sc-domain:", "")}
                </ActionButton>
              ))}
          </p>
        )}
        <KeyFileForm again />
        <ActionButton
          action={disconnectSearchConsole}
          className="danger"
          yes="Yes, disconnect"
          ask="Remove the Google key from this dashboard? Search Console itself stays as it is."
        >
          Disconnect Search Console
        </ActionButton>
      </section>
    </>
  );
}
