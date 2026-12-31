import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteItem, moveItem } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { Editor } from "@/components/admin/Editor";
import { Icon } from "@/components/admin/Icon";
import { Empty, PageHead, PageTabs } from "@/components/admin/PageHead";
import { WithPreview } from "@/components/admin/WithPreview";
import { linkFor } from "@/lib/admin-nav";
import { requireAdmin } from "@/lib/auth";
import { emptyItem } from "@/lib/conform";
import { getContent, readSaved } from "@/lib/content";
import { buttonShapes, fonts } from "@/lib/design";
import { aligns, levels, sizes } from "@/lib/headings";
import { backgrounds, blockKinds } from "@/lib/own-pages";
import { defaults } from "@/lib/defaults";
import { versionOf } from "@/lib/edit";
import { tabsFor } from "@/lib/page-tabs";
import { phoneScreens, sections } from "@/lib/sections";

const addressOf = {
  industries: (id) => `/${id}`,
  services: (id) => `/services/${id}`,
  stories: () => "/results",
  ownPages: (id) => `/${id}`,
};

/** Answers for fields where only some make sense. */
const choicesFor = (key, content) => {
  const plans = content.settings.plans.map((plan) => [plan.id, plan.name]);
  const screens = phoneScreens.map((name) => [name, name]);
  const groups = (list) => list.map((group) => [group.id, group.name]);
  return (
    {
      industries: { group: groups(content.industryGroups) },
      services: {
        group: groups(content.serviceGroups),
        plan: [["", "None: it’s an add-on"], ...plans],
        phone: screens,
      },
      ownPages: {
        kind: blockKinds,
        headingLevel: [["", "H2 (usual)"], ...levels.filter(([id]) => id !== "h2")],
        headingSize: [["", "Usual"], ...sizes],
        headingAlign: [["", "Usual"], ...aligns],
        background: Object.entries(backgrounds).map(([id, { name }]) => [id, name]),
      },
      design: {
        headFont: fonts.map(([id, name]) => [id, name]),
        bodyFont: fonts.map(([id, name]) => [id, name]),
        buttonShape: buttonShapes,
      },
      serviceGroups: { phone: screens },
      "copy.freeChecks": { phone: screens },
      stories: {
        trade: content.industries.map((item) => [item.id, item.nav]),
        "services[]": content.services.map((item) => [item.name, item.name]),
      },
      settings: { "plans[]": plans },
      planFeatures: { "items.1": plans.map(([, name], index) => [index, name]) },
    }[key] ?? {}
  );
};

const newNames = {
  industries: "Add an industry page",
  services: "Add a service",
  ownPages: "Add a page",
  stories: "Add a client story",
};

export default async function SectionPage({ params, searchParams }) {
  await requireAdmin();
  const { section: key } = await params;
  const section = sections.find((entry) => entry.key === decodeURIComponent(key));
  if (!section) notFound();
  const { item: id, find, q, like } = await searchParams;
  const [content, saved, version] = await Promise.all([getContent(), readSaved(), versionOf(section.key)]);
  const value = content[section.key];
  const shared = {
    section: section.key,
    version,
    choices: choicesFor(section.key, content),
    isChanged: section.key in saved.sections,
  };

  if (section.items && id) {
    const isNew = id === "new";
    const similar = isNew && section.key === "industries" && value.find((entry) => entry.id === like);
    const item = isNew
      ? emptyItem(defaults[section.key], section.key)
      : value.find((entry) => entry.id === id);
    if (!item) notFound();
    if (isNew) {
      if (section.key === "industries")
        Object.assign(
          item,
          { group: "home", leadCost: null, jobRate: null, jobValue: null },
          // Everything of a similar page, except what must be its own.
          similar && {
            ...structuredClone(similar),
            id: "",
            nav: "",
            formName: "",
            who: "",
            states: [],
            leadCost: null,
            leadCostSource: "",
            jobRate: null,
            jobValue: null,
            lowPromise: false,
          },
        );
      if (section.key === "services") Object.assign(item, { group: "found", phone: "maps" });
      if (section.key === "stories")
        Object.assign(item, { id: "new-story", trade: content.industries[0]?.id ?? "" });
      if (section.key === "ownPages") Object.assign(item, { show: true, background: "purple" });
    }
    const name = item.nav || item.name;
    const editor = (
      <Editor
        key={`${id} ${similar?.id ?? ""}`}
        {...shared}
        value={item}
        original={isNew ? undefined : defaults[section.key].find((entry) => entry.id === id)}
        item={isNew ? undefined : id}
        isNew={isNew}
        view={isNew ? undefined : addressOf[section.key](id)}
      />
    );
    return (
      <>
        <PageHead
          title={isNew ? (newNames[section.key] ?? "Add new") : name}
          back={[`/admin/content/${section.key}`, linkFor(`/admin/content/${section.key}`)[1]]}
          tag={item.show === false && <span className="tag">Not on the website</span>}
          actions={
            !isNew && (
              <ActionButton
                action={deleteItem}
                values={[section.key, id]}
                go={`/admin/content/${section.key}`}
                className="danger"
                yes="Yes, remove it"
                ask={`Remove “${name}” from the website? You can bring it back under History. If it has its own page, add a redirect for the old address.`}
              >
                Remove from the website
              </ActionButton>
            )
          }
        >
          {isNew &&
            section.key === "industries" &&
            "Fill in the form and save. The page, its menu links, sitemap entry and search title are made by themselves."}
        </PageHead>
        {!isNew && section.key !== "stories" && (
          <PageTabs
            at="text"
            {...tabsFor(`${section.key}?item=${id}`, item.show !== false && addressOf[section.key](id))}
          />
        )}
        {isNew && section.key === "industries" && (
          <>
            <form className="filters">
              <input type="hidden" name="item" value="new" />
              <select name="like" defaultValue={similar?.id ?? ""} aria-label="Start from a similar page">
                <option value="">Start empty</option>
                {value.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    Start from {entry.nav}
                  </option>
                ))}
              </select>
              <button>Use it</button>
            </form>
            {similar && (
              <p className="hint">
                Copied from {similar.nav}. Its cost and promise numbers were left out. Rewrite the text:
                Google skips pages that say the same.
              </p>
            )}
          </>
        )}
        <WithPreview linked src={!isNew && item.show !== false && addressOf[section.key](id)}>
          {editor}
        </WithPreview>
      </>
    );
  }

  if (section.items) {
    const query = String(q ?? "")
      .trim()
      .toLowerCase();
    const list = value.filter(
      (entry) =>
        !query ||
        `${entry.nav ?? ""} ${entry.name ?? ""} ${entry.company ?? ""} ${entry.id}`
          .toLowerCase()
          .includes(query),
    );
    const groups = { industries: content.industryGroups, services: content.serviceGroups }[section.key];
    return (
      <>
        <PageHead
          title={linkFor(`/admin/content/${section.key}`)[1]}
          actions={
            <Link className="button main" href={`/admin/content/${section.key}?item=new`}>
              <Icon name="plus" size={16} /> {newNames[section.key]}
            </Link>
          }
        >
          {section.key === "ownPages"
            ? "Build a page from a heading and blocks: text, pictures, plans, a calculator, a calendar and more. To link to it, add it under Menu and footer."
            : "The website shows them in this order. Use the arrows to change it."}
          {section.key === "stories" && " The first three show in full on the results page."}
          {section.key === "industries" &&
            ` The first ${content.navigation.industriesShown} show in the footer.`}
        </PageHead>
        <form className="filters" hidden={value.length < 8 && !query}>
          <input
            type="search"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search"
            aria-label={`Search ${section.name}`}
          />
          <button>Search</button>
        </form>
        {!list.length &&
          (query ? (
            <Empty icon="search" title="Nothing matches your search." />
          ) : (
            <Empty icon="page" title="Nothing here yet.">
              Use the button at the top to add the first one.
            </Empty>
          ))}
        <div className="scroll" hidden={!list.length}>
          <table className="rows">
            <tbody>
              {list.map((entry) => (
                <tr key={entry.id}>
                  <td className="wide-cell">
                    <Link
                      prefetch={false}
                      className="whole"
                      href={`/admin/content/${section.key}?item=${entry.id}`}
                    >
                      {entry.nav ?? entry.name}
                    </Link>
                    <small>
                      {section.key === "stories"
                        ? `${content.industries.find((item) => item.id === entry.trade)?.nav ?? entry.trade}${entry.approved ? "" : ", placeholder"}`
                        : `${entry.show === false ? "Not on the website" : (groups?.find((group) => group.id === entry.group)?.name ?? "On the website")}, ${addressOf[section.key](entry.id)}`}
                    </small>
                  </td>
                  {!query && (
                    <td>
                      <span className="list-tools">
                        <ActionButton
                          action={moveItem}
                          values={[section.key, entry.id, -1]}
                          disabled={entry === value[0]}
                          busyText="…"
                          aria-label={`Move ${entry.nav ?? entry.name} up`}
                        >
                          <Icon name="up" size={16} />
                        </ActionButton>
                        <ActionButton
                          action={moveItem}
                          values={[section.key, entry.id, 1]}
                          disabled={entry === value.at(-1)}
                          busyText="…"
                          aria-label={`Move ${entry.nav ?? entry.name} down`}
                        >
                          <Icon name="down" size={16} />
                        </ActionButton>
                      </span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  const isText = section.key.startsWith("copy.");
  const editor = (
    <Editor
      key={section.key}
      {...shared}
      value={
        section.key === "settings"
          ? (({ trades, ...rest }) => rest)(value)
          : section.key === "site"
            ? (({ phoneHref, ...rest }) => rest)(value)
            : value
      }
      original={defaults[section.key]}
      view={section.view}
      isText={isText}
      isPage={section.area === "Pages"}
      find={String(find ?? "")}
    />
  );
  const [href, menuName, , about] = linkFor(`/admin/content/${section.key}`);
  const hasMenuLink = href !== "/admin/content";
  return (
    <>
      <PageHead
        title={hasMenuLink ? menuName : section.name}
        back={hasMenuLink ? undefined : ["/admin/content", "All pages"]}
      >
        {hasMenuLink
          ? `${about}.`
          : section.area.startsWith("Blocks") &&
            "This shows on several pages. Change it once, and it changes everywhere."}
      </PageHead>
      {isText && <PageTabs at="text" {...tabsFor(section.key)} />}
      {section.key === "status" ? (
        <div className="narrow">{editor}</div>
      ) : (
        <WithPreview linked={section.key !== "design"} src={section.view}>
          {editor}
        </WithPreview>
      )}
    </>
  );
}
