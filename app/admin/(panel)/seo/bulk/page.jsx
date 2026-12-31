import Link from "next/link";
import { BulkEditor } from "@/components/admin/SeoForms";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getPages } from "@/lib/seo/pages";

const perPage = 25;

export default async function BulkPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const query = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const type = String(params.type ?? "");
  const show = String(params.show ?? "");
  const all = (await getPages()).filter((page) => !page.noindex);
  const types = [...new Set(all.map((page) => page.type))];
  const filters = {
    phrase: (page) => !page.keyword,
    title: (page) => page.title.length < 30 || page.title.length > 60,
    description: (page) => page.description.length < 70 || page.description.length > 160,
    edited: (page) => Object.keys(page.own).length > 0,
  };
  const found = all.filter(
    (page) =>
      (!type || page.type === type) &&
      (!Object.hasOwn(filters, show) || filters[show](page)) &&
      (!query || `${page.path} ${page.label} ${page.title} ${page.keyword}`.toLowerCase().includes(query)),
  );
  const count = Math.max(1, Math.ceil(found.length / perPage));
  const at = Math.min(count, Math.max(1, Math.floor(Number(params.page)) || 1));
  const link = (number) => `/admin/seo/bulk?${new URLSearchParams({ q: query, type, show, page: number })}`;
  const list = found
    .slice((at - 1) * perPage, at * perPage)
    .map(({ path, label, own, defaultTitle, defaultDescription }) => ({
      path,
      label,
      defaultTitle,
      defaultDescription,
      title: own.title ?? "",
      description: own.description ?? "",
      keyword: own.keyword ?? "",
    }));
  return (
    <>
      <PageHead
        title="Edit many pages"
        actions={
          <a className="button" href="/admin/export/seo.csv" download>
            Download as a spreadsheet
          </a>
        }
      >
        Grey text is made automatically. Type over it to use your own. Save before you go to another list.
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
        <select name="show" defaultValue={show} aria-label="Which pages">
          <option value="">All pages</option>
          <option value="phrase">No search phrase</option>
          <option value="title">Title too short or long</option>
          <option value="description">Description too short or long</option>
          <option value="edited">Edited before</option>
        </select>
        <button>Show</button>
      </form>
      <p className="hint">
        {found.length} {found.length === 1 ? "page" : "pages"}
      </p>
      {list.length > 0 && <BulkEditor key={link(at)} pages={list} />}
      {count > 1 && (
        <p className="pages">
          {at > 1 && <Link href={link(at - 1)}>Previous</Link>}
          Page {at} of {count}
          {at < count && <Link href={link(at + 1)}>Next</Link>}
        </p>
      )}
    </>
  );
}
