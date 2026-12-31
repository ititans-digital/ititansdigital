import Link from "next/link";
import { SpeedForm, SpeedKeyForm } from "@/components/admin/GoogleForms";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { Level, Score } from "@/components/admin/Score";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { readGoogle, speedLevel } from "@/lib/google";
import { getPages } from "@/lib/seo/pages";
import { showTime } from "@/lib/show";
import { readJson } from "@/lib/store";

const looks = [
  ["mobile", "Phone"],
  ["desktop", "Computer"],
];
const kinds = [
  ["performance", "Speed"],
  ["accessibility", "Easy to use for everyone"],
  ["practices", "Good practice"],
  ["seo", "SEO"],
];

const Numbers = ({ title, about, list }) => (
  <>
    <h3>{title}</h3>
    {about && <p className="hint">{about}</p>}
    <table>
      <tbody>
        {list.map(([name, value, level]) => (
          <tr key={name}>
            <td className="wide-cell">{name}</td>
            <td className="number">{value}</td>
            <td>
              <Level level={level} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
);

export default async function SpeedPage({ searchParams }) {
  await requireAdmin();
  const { path } = await searchParams;
  const [pages, tests, google, { site }] = await Promise.all([
    getPages(),
    readJson("speed", {}),
    readGoogle(),
    getContent(),
  ]);
  const nameOf = Object.fromEntries(pages.map((page) => [page.path, page.label]));
  const list = Object.entries(tests).filter(([key]) => nameOf[key]);
  const open = typeof path === "string" && Object.hasOwn(tests, path) && nameOf[path] ? path : list[0]?.[0];
  return (
    <>
      <PageHead title="Page speed">
        Google PageSpeed Insights opens a page of {site.url} on a phone and a computer, and says what to fix.
        It tests the website that is live at that address, not this computer.
      </PageHead>
      <SpeedForm pages={pages.map((page) => [page.path, page.label])} start={open ?? "/"} key={open} />
      {!list.length && (
        <Empty icon="clock" title="Nothing tested yet">
          Choose a page and press “Test this page”. The last result of every page stays here.
        </Empty>
      )}
      {list.length > 0 && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Phone</th>
                <th scope="col">Computer</th>
                <th scope="col">Tested (Central)</th>
              </tr>
            </thead>
            <tbody>
              {list.map(([key, test]) => (
                <tr key={key}>
                  <td className="wide-cell">
                    <Link
                      prefetch={false}
                      href={`/admin/seo/speed?path=${encodeURIComponent(key)}`}
                      aria-current={key === open ? "page" : undefined}
                    >
                      {nameOf[key]}
                    </Link>
                    <small>{key}</small>
                  </td>
                  {looks.map(([look]) => (
                    <td key={look}>
                      {test[look] ? (
                        <Score
                          value={test[look].scores.performance}
                          level={speedLevel(test[look].scores.performance)}
                        />
                      ) : (
                        "–"
                      )}
                    </td>
                  ))}
                  <td>{showTime((test.mobile ?? test.desktop).at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <>
          <h2 className="part">{nameOf[open]}</h2>
          <div className="halves">
            {looks
              .filter(([look]) => tests[open][look])
              .map(([look, name]) => {
                const test = tests[open][look];
                return (
                  <section key={look} className="panel">
                    <h2>{name}</h2>
                    <ul className="speed-scores">
                      {kinds.map(([kind, label]) => (
                        <li key={kind}>
                          <Score value={test.scores[kind]} level={speedLevel(test.scores[kind])} />
                          {label}
                        </li>
                      ))}
                    </ul>
                    {test.field.length > 0 && (
                      <Numbers title="Real visitors" about="Chrome users, last 28 days." list={test.field} />
                    )}
                    <Numbers title="Google’s test" list={test.metrics} />
                    {test.fixes.length > 0 && (
                      <>
                        <h3>What to fix</h3>
                        <ul>
                          {test.fixes.map(([title, value]) => (
                            <li key={title}>
                              {title}
                              {value && <small>{value}</small>}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </section>
                );
              })}
          </div>
        </>
      )}
      <section className="panel">
        <h2>API key</h2>
        <p>
          Open the{" "}
          <a
            href="https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com"
            target="_blank"
            rel="noreferrer"
          >
            PageSpeed Insights API
          </a>
          , press Enable, then{" "}
          <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">
            make an API key
          </a>{" "}
          and paste it here.
        </p>
        <SpeedKeyForm ending={google.speedKey.slice(-4)} />
      </section>
    </>
  );
}
