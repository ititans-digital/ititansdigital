import Link from "next/link";
import { LayoutForm } from "@/components/admin/LayoutForm";
import { PageHead, PageTabs } from "@/components/admin/PageHead";
import { WithPreview } from "@/components/admin/WithPreview";
import { tabsFor } from "@/lib/page-tabs";
import { requireAdmin } from "@/lib/auth";
import { getContent, readSaved } from "@/lib/content";
import { versionOf } from "@/lib/edit";
import { layouts as original, pageSections } from "@/lib/page-sections";

export default async function SectionsPage({ searchParams }) {
  await requireAdmin();
  const { page: asked } = await searchParams;
  const page = Object.hasOwn(pageSections, String(asked)) ? asked : "home";
  const [{ layouts }, saved, version] = await Promise.all([getContent(), readSaved(), versionOf("layouts")]);
  const isChanged = (key) => JSON.stringify(layouts[key]) !== JSON.stringify(original[key]);
  const { name, view, parts } = pageSections[page];
  return (
    <>
      <PageHead title="Page sections">Hide a section, or change the order they show in.</PageHead>
      <nav className="pills" aria-label="Pages">
        {Object.entries(pageSections).map(([key, item]) => (
          <Link
            key={key}
            href={`/admin/sections?page=${key}`}
            prefetch={false}
            aria-current={key === page ? "true" : undefined}
          >
            {item.name}
            {saved.sections.layouts && isChanged(key) && <span className="tag">Edited</span>}
          </Link>
        ))}
      </nav>
      <PageTabs at="sections" {...tabsFor(`copy.${page}`)} />
      <WithPreview src={view}>
        <section className="panel">
          <h2>{name}</h2>
          <p className="hint">
            {["service", "industry"].includes(page)
              ? "Turn a section off to hide it. This changes all of these pages at once."
              : "Turn a section off to hide it. Use the arrows to move it."}
          </p>
          <LayoutForm
            key={page}
            page={page}
            layouts={layouts}
            original={original[page]}
            names={Object.fromEntries(parts)}
            version={version}
            view={view}
          />
        </section>
        <p className="hint">
          The other pages have one section each. To hide a whole page, take it out of the menu and hide it
          from Google in its search settings.
        </p>
      </WithPreview>
    </>
  );
}
