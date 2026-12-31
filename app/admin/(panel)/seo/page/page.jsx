import Link from "next/link";
import { notFound } from "next/navigation";
import { AddressForm } from "@/components/admin/SeoForms";
import { SeoEditor } from "@/components/admin/SeoEditor";
import { PageHead, PageTabs } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { versionOf } from "@/lib/edit";
import { tabsFor } from "@/lib/page-tabs";
import { getReport } from "@/lib/seo/audit";

export default async function SeoPagePage({ searchParams }) {
  await requireAdmin();
  const { path } = await searchParams;
  const [{ pages, from }, { seo, site }] = await Promise.all([getReport(), getContent()]);
  const page = pages.find((item) => item.path === path);
  if (!page) notFound();
  const { industry, ownPage, service, post, ...shown } = page;
  const nameOf = (link) => pages.find((item) => item.path === link)?.label ?? link;
  const linkedFrom = from[path] ?? [];
  const linksTo = page.facts?.links ?? [];
  const editLink = (link) => (
    <li key={link}>
      <Link prefetch={false} href={`/admin/seo/page?path=${encodeURIComponent(link)}`}>
        {nameOf(link)}
      </Link>
    </li>
  );
  return (
    <>
      <PageHead title={page.label} back={["/admin/seo", "Titles and descriptions"]}>
        {page.path}
      </PageHead>
      {page.edit !== "settings" && <PageTabs at="search" {...tabsFor(page.edit, path)} />}
      <SeoEditor
        key={path}
        page={shown}
        version={await versionOf(`page:${path}`)}
        siteUrl={site.url}
        siteName={site.name}
        siteImage={page.picture || seo.shareImage}
      />
      {(service || industry || ownPage) && (
        <section className="panel">
          <h2>Address of this page</h2>
          <AddressForm key={path} path={path} />
        </section>
      )}
      {page.facts?.outline && (
        <section className="panel">
          <h2>Headings on this page</h2>
          <ul className="outline">
            {page.facts.outline.map(([level, text], index) => (
              <li key={index} style={{ marginLeft: (level - 1) * 22 }}>
                <span className="tag">H{level}</span> {text}
              </li>
            ))}
          </ul>
        </section>
      )}
      {page.facts?.links && (
        <section className="panel">
          <h2>Links</h2>
          <details>
            <summary>{linkedFrom.length} pages link here</summary>
            <ul className="sections">{linkedFrom.map(editLink)}</ul>
          </details>
          <details>
            <summary>This page links to {linksTo.length} pages</summary>
            <ul className="sections">
              {linksTo.map((link) =>
                pages.some((item) => item.path === link) ? editLink(link) : <li key={link}>{link}</li>,
              )}
            </ul>
          </details>
        </section>
      )}
    </>
  );
}
