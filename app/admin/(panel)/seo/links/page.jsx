import Link from "next/link";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getReport } from "@/lib/seo/audit";

export default async function LinksPage({ searchParams }) {
  await requireAdmin();
  const { sort } = await searchParams;
  const report = await getReport();
  if (!report.at)
    return (
      <>
        <PageHead title="Links" />
        <Empty
          icon="link"
          title="Run the site check first"
          action={
            <Link className="button main" href="/admin/seo/audit">
              Go to the site check
            </Link>
          }
        >
          It finds every link between your pages.
        </Empty>
      </>
    );
  const known = report.pages.filter((page) => page.facts?.links);
  const broken = known.flatMap((page) => page.others.broken.map((link) => [page, link]));
  const list = known
    .filter((page) => !page.noindex)
    .sort((a, b) =>
      sort === "most" ? b.others.inbound - a.others.inbound : a.others.inbound - b.others.inbound,
    );
  const edit = (page) => (
    <Link prefetch={false} href={`/admin/seo/page?path=${encodeURIComponent(page.path)}`}>
      {page.label}
    </Link>
  );
  return (
    <>
      <PageHead title="Links">
        Pages that more of your own pages link to are easier for Google to find and rank.
      </PageHead>
      <section className="panel">
        <h2>Broken links</h2>
        {broken.length ? (
          <table>
            <thead>
              <tr>
                <th scope="col">Broken address</th>
                <th scope="col">On page</th>
              </tr>
            </thead>
            <tbody>
              {broken.map(([page, link]) => (
                <tr key={`${page.path} ${link}`}>
                  <td className="wide-cell">{link}</td>
                  <td>{edit(page)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>None found in the last site check.</p>
        )}
      </section>
      <p>
        {sort === "most" ? (
          <Link href="/admin/seo/links">Show fewest links first</Link>
        ) : (
          <Link href="/admin/seo/links?sort=most">Show most links first</Link>
        )}
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">Pages linking here</th>
              <th scope="col">Links on it</th>
            </tr>
          </thead>
          <tbody>
            {list.map((page) => (
              <tr key={page.path}>
                <td className="wide-cell">
                  {edit(page)}
                  <small>{page.path}</small>
                </td>
                <td className="number">{page.others.inbound}</td>
                <td className="number">{page.facts.links.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">Links from other websites aren’t listed. Google Search Console shows those.</p>
    </>
  );
}
