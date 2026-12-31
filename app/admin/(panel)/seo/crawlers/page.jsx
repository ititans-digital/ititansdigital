import { tellSearchEngines } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { SeoSection } from "@/components/admin/SeoSection";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { indexNowState } from "@/lib/seo/indexnow";
import { getPages } from "@/lib/seo/pages";
import { robotsText } from "@/lib/seo/robots";
import { showTime } from "@/lib/show";

export default async function SeoCrawlersPage() {
  await requireAdmin();
  const [{ seo, site }, pages, state] = await Promise.all([getContent(), getPages(), indexNowState()]);
  const listed = seo.indexable
    ? pages.filter((page) => !page.noindex && page.inSitemap && page.canonical === page.path).length
    : 0;
  const open = (href, text) => (
    <a href={href} target="_blank" rel="noreferrer">
      {text}
    </a>
  );
  return (
    <SeoSection
      title="Sitemap and robots.txt"
      fields={["crawlers", "llms", "robotsExtra"]}
      after={
        <>
          <section className="panel">
            <h2>What is live now</h2>
            <h3>robots.txt</h3>
            <pre>{await robotsText()}</pre>
            <h3>sitemap.xml, {listed} pages</h3>
            <p className="hint">Made by itself. New pages are added, hidden pages are left out.</p>
            <details>
              <summary>See the addresses</summary>
              <ul className="sections">
                {(seo.indexable ? pages : [])
                  .filter((page) => !page.noindex && page.inSitemap && page.canonical === page.path)
                  .map((page) => (
                    <li key={page.path}>{page.path}</li>
                  ))}
              </ul>
            </details>
          </section>
          <section className="panel">
            <h2>Tell search engines about changes</h2>
            <p>
              Sends the addresses of your {listed} listed pages to IndexNow, which passes them to Bing and
              others. Google doesn’t take part: submit your sitemap once in Search Console, at{" "}
              <code>{new URL("/sitemap.xml", site.url).href}</code>.
            </p>
            <p>{state.sent ? `Last sent ${showTime(state.sent)}: ${state.pages} pages.` : "Not sent yet."}</p>
            <ActionButton
              action={tellSearchEngines}
              yes="Yes, send them"
              ask={`Send ${listed} page addresses to IndexNow (Bing and others)?`}
              busyText="Sending…"
            >
              Send now
            </ActionButton>
          </section>
        </>
      }
    >
      Choose who may read the website. See the live {open("/robots.txt", "robots.txt")} and{" "}
      {open("/sitemap.xml", "sitemap")} ({listed} pages)
      {seo.llms.on && <>, and {open("/llms.txt", "llms.txt")}</>}.
    </SeoSection>
  );
}
