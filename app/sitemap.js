import { getContent } from "@/lib/content";
import { getPages } from "@/lib/seo/pages";

export const dynamic = "force-dynamic";

/** Every page search engines may list. Pages that point to another address are left out. */
export default async function sitemap() {
  const { seo, site } = await getContent();
  if (!seo.indexable) return [];
  return (await getPages())
    .filter((page) => !page.noindex && page.inSitemap && page.canonical === page.path)
    .map((page) => ({
      url: new URL(page.path, site.url).href,
      ...(page.own.changed || page.post
        ? { lastModified: [page.own.changed, page.post?.modified].filter(Boolean).sort().at(-1) }
        : {}),
    }));
}
