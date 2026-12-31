import Link from "next/link";
import { Icon } from "@/components/admin/Icon";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent, readSaved } from "@/lib/content";
import { linkFor } from "@/lib/admin-nav";
import { tabsFor } from "@/lib/page-tabs";
import { sections } from "@/lib/sections";

/** Every text inside a value that has the words in it. */
function findText(value, query, found = []) {
  if (typeof value === "string") {
    if (value.toLowerCase().includes(query)) found.push(value);
  } else if (value && typeof value === "object")
    for (const item of Object.values(value)) findText(item, query, found);
  return found;
}

/** Texts by where they show, for the list of all pages. */
const isAd = ({ key }) => key.startsWith("copy.ad") && key !== "copy.adSpend";
const parts = [
  ["Pages", "Choose a page to change its text.", (item) => item.area === "Pages" && !isAd(item)],
  ["Pages for ads", "Pages you send people to from an ad. Google doesn’t list them.", isAd],
  [
    "Shared by several pages",
    "Change it once, and it changes everywhere.",
    (item) => item.area.startsWith("Blocks"),
  ],
  ["Groups, labels and tables", "", (item) => item.area === "Lists" || item.area === "Business"],
];

const Row = ({ item: { key, name, view }, isEdited, count }) => {
  const { sections: layout, search } = key.startsWith("copy.") ? tabsFor(key) : {};
  return (
    <tr>
      <td className="wide-cell">
        <Link prefetch={false} className="whole" href={`/admin/content/${key}`}>
          {name}
        </Link>
        <small>{count ? `Shared by ${count} pages` : view}</small>
      </td>
      <td>{isEdited && <span className="tag">Edited</span>}</td>
      <td className="also">
        {layout && (
          <Link prefetch={false} href={layout}>
            Sections
          </Link>
        )}
        {search && (
          <Link prefetch={false} href={search}>
            SEO
          </Link>
        )}
        <Icon name="next" size={16} />
      </td>
    </tr>
  );
};

export default async function ContentPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const query = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const [content, saved] = await Promise.all([getContent(), readSaved()]);
  const results =
    query &&
    sections.flatMap(({ key, name, items }) =>
      items
        ? content[key].flatMap((item) => {
            const [text] = findText(item, query);
            return text
              ? [
                  {
                    href: `/admin/content/${key}?item=${item.id}`,
                    name: `${name}: ${item.nav ?? item.name}`,
                    text,
                  },
                ]
              : [];
          })
        : findText(content[key], query).map((text) => ({
            href: `/admin/content/${key}${key.startsWith("copy.") ? `?find=${encodeURIComponent(query)}` : ""}`,
            name,
            text,
          })),
    );
  const counts = {
    "copy.service": content.services.length,
    "copy.industry": content.industries.length,
    "copy.tool": Object.keys(content["copy.tool"].tools).length,
  };
  // What has its own place in the menu isn’t repeated here.
  const isListed = ({ key }) => linkFor(`/admin/content/${key}`)?.[0] === "/admin/content";
  return (
    <>
      <PageHead title="All pages">
        Change the text, the sections and the search settings of any page.
      </PageHead>
      <form className="filters">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Find any text on the website"
          aria-label="Find text"
        />
        <button>Find</button>
        {query && (
          <Link className="button" href="/admin/content">
            Show all pages
          </Link>
        )}
      </form>
      {results ? (
        <section className="panel">
          <h2>
            {results.length} {results.length === 1 ? "result" : "results"}
          </h2>
          <table className="rows">
            <tbody>
              {results.slice(0, 100).map((item, index) => (
                <tr key={index}>
                  <td className="wide-cell">
                    <Link prefetch={false} className="whole" href={item.href}>
                      {item.name}
                    </Link>
                    <small>{item.text.slice(0, 160)}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.length > 100 && (
            <p className="hint">Showing the first 100. Add more words to narrow it down.</p>
          )}
          <p className="hint">
            Can’t find it? Labels and buttons inside forms, calculators and phone drawings are under{" "}
            <Link href={`/admin/wording?q=${encodeURIComponent(query)}`}>Words in forms</Link>.
          </p>
        </section>
      ) : (
        parts.map(([title, about, isIn]) => (
          <section key={title} className="list-part">
            <h2>{title}</h2>
            {about && <p className="hint">{about}</p>}
            <div className="scroll">
              <table className="rows">
                <tbody>
                  {sections
                    .filter((item) => isIn(item) && isListed(item))
                    .map((item) => (
                      <Row
                        key={item.key}
                        item={item}
                        isEdited={item.key in saved.sections}
                        count={counts[item.key]}
                      />
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        ))
      )}
    </>
  );
}
