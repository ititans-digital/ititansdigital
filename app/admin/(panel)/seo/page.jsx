import Link from "next/link";
import { Score } from "@/components/admin/Score";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getReport } from "@/lib/seo/audit";

export default async function SeoPagesPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const query = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const type = String(params.type ?? "");
  const issue = String(params.issue ?? "");
  const report = await getReport();
  const types = [...new Set(report.pages.map((page) => page.type))];
  const issueName = report.pages
    .flatMap((page) => page.checks)
    .find((item) => item.id === issue && item.level !== "good");
  const list = report.pages
    .filter(
      (page) =>
        (!type || page.type === type) &&
        (!issue || page.checks.some((item) => item.id === issue && item.level !== "good")) &&
        (!query ||
          `${page.path} ${page.label} ${page.title} ${page.description} ${page.keyword}`
            .toLowerCase()
            .includes(query)),
    )
    .sort((a, b) => (params.sort === "score" ? a.score - b.score : 0));
  return (
    <>
      <PageHead title="Titles and descriptions">
        Choose a page to change how it looks in Google and when someone shares it.
      </PageHead>
      <form className="filters">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Name, address, title or search phrase"
          aria-label="Search pages"
        />
        <select name="type" defaultValue={type} aria-label="Kind of page">
          <option value="">Every kind</option>
          {types.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select name="sort" defaultValue={params.sort ?? ""} aria-label="Order">
          <option value="">Website order</option>
          <option value="score">Lowest score first</option>
        </select>
        <button>Show</button>
      </form>
      {issue && (
        <p>
          Showing pages with this to improve: <strong>{issueName?.label ?? issue}</strong>.{" "}
          <Link href="/admin/seo">Show all pages</Link>
        </p>
      )}
      <p className="hint">
        {list.length} {list.length === 1 ? "page" : "pages"}
      </p>
      <div className="scroll">
        <table className="rows">
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">Title and description</th>
              <th scope="col">Score</th>
            </tr>
          </thead>
          <tbody>
            {list.map((page) => (
              <tr key={page.path}>
                <td>
                  <Link
                    prefetch={false}
                    className="whole"
                    href={`/admin/seo/page?path=${encodeURIComponent(page.path)}`}
                  >
                    {page.label}
                  </Link>
                  {Object.keys(page.own).length > 0 && <span className="tag">Edited</span>}
                  <small>{page.path}</small>
                </td>
                <td className="wide-cell">
                  {page.title}
                  <small>{page.description}</small>
                </td>
                <td>{page.noindex ? <span className="tag">Hidden</span> : <Score value={page.score} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
