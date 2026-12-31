import Link from "next/link";
import { audit } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { Level, Score } from "@/components/admin/Score";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getReport } from "@/lib/seo/audit";
import { showTime } from "@/lib/show";

/** Names of the problems, without the numbers of one page. */
const names = {
  status: "Pages that don’t open",
  title: "Title too short or too long",
  description: "Description too short or too long",
  "same-title": "Same title on several pages",
  "same-description": "Same description on several pages",
  canonical: "Google is sent to another address",
  image: "No picture for shared links",
  keyword: "No search phrase chosen",
  "same-phrase": "Same search phrase on several pages",
  "keyword-title": "Search phrase not in the title",
  "keyword-description": "Search phrase not in the description",
  "keyword-h1": "Search phrase not in the main heading",
  "keyword-text": "Search phrase not in the text",
  h1: "Not exactly one main heading",
  headings: "Heading levels are skipped",
  words: "Little text",
  inbound: "Few pages link here",
  schema: "No search markup",
  "schema-valid": "Search markup with an error",
  alt: "Pictures without a description",
  links: "Broken links",
  speed: "Slow answer",
  size: "Large page",
};

export default async function AuditPage() {
  await requireAdmin();
  const report = await getReport();
  const issues = {};
  for (const page of report.pages)
    for (const check of page.checks) {
      if (check.level === "good") continue;
      const issue = (issues[check.id] ??= { id: check.id, level: "warn", tip: check.tip, pages: 0 });
      issue.pages++;
      if (check.level === "bad") issue.level = "bad";
    }
  const list = Object.values(issues).sort((a, b) =>
    a.level === b.level ? b.pages - a.pages : a.level === "bad" ? -1 : 1,
  );
  const worst = report.pages
    .filter((page) => !page.noindex)
    .sort((a, b) => a.score - b.score)
    .slice(0, 10);
  return (
    <>
      <PageHead
        title="Site check"
        actions={
          <ActionButton action={audit} className="main" busyText="Checking every page…">
            {report.at ? "Check again" : "Check the website"}
          </ActionButton>
        }
      >
        Opens every page of the website the way a search engine does.{" "}
        {report.at && `Last checked ${showTime(report.at)} (Central).`}
      </PageHead>
      {!report.at && (
        <Empty icon="check" title="Not checked yet">
          Press “Check the website”. It takes a few seconds, then every page gets a score and a list of what
          to fix.
        </Empty>
      )}
      {report.hidden && (
        <p className="problems">
          The whole website is hidden from search engines. <Link href="/admin/seo/settings">Change this</Link>
        </p>
      )}
      {report.at && (
        <>
          <div className="tiles">
            <div>
              <span>SEO score</span>
              <strong>
                <Score value={report.score} />
              </strong>
              <small>Average of all pages in search</small>
            </div>
            <div>
              <span>Pages checked</span>
              <strong>{report.pages.filter((page) => page.facts).length}</strong>
              <small>
                {report.pages.filter((page) => page.noindex).length} are hidden from search on purpose
              </small>
            </div>
            <div>
              <span>Must fix</span>
              <strong>
                {report.pages.reduce(
                  (sum, page) => sum + page.checks.filter((item) => item.level === "bad").length,
                  0,
                )}
              </strong>
              <small>Problems that hurt search results</small>
            </div>
          </div>
          <section className="panel">
            <h2>What to improve</h2>
            {list.length ? (
              <table className="rows">
                <tbody>
                  {list.map((issue) => (
                    <tr key={issue.id}>
                      <td>
                        <Level level={issue.level} />
                      </td>
                      <td className="wide-cell">
                        <strong>{names[issue.id] ?? issue.id}</strong>
                        <small>{issue.tip}</small>
                      </td>
                      <td>
                        <Link className="whole" href={`/admin/seo?issue=${issue.id}`}>
                          {issue.pages} {issue.pages === 1 ? "page" : "pages"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>Nothing to improve.</p>
            )}
          </section>
          <section className="panel">
            <h2>Lowest scores</h2>
            <table className="rows">
              <tbody>
                {worst.map((page) => (
                  <tr key={page.path}>
                    <td className="wide-cell">
                      <Link className="whole" href={`/admin/seo/page?path=${encodeURIComponent(page.path)}`}>
                        {page.label}
                      </Link>
                      <small>{page.path}</small>
                    </td>
                    <td>
                      <Score value={page.score} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <p className="hint">
            This checks the pages themselves. Google rankings and clicks are under{" "}
            <Link href="/admin/seo/google">Search Console</Link>, and links from other websites aren’t checked
            here.
          </p>
        </>
      )}
    </>
  );
}
