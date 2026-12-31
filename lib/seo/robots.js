import "server-only";
import { getContent } from "@/lib/content";

/**
 * What robots.txt says. Pages stay readable even when the site is hidden from search:
 * search engines have to read the "noindex" tag to obey it.
 */
export async function robotsText() {
  const { seo, site } = await getContent();
  const lines = ["User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /api/"];
  const blocked = Object.keys(seo.crawlers).filter((name) => !seo.crawlers[name]);
  if (blocked.length) lines.push("", ...blocked.map((name) => `User-agent: ${name}`), "Disallow: /");
  if (seo.robotsExtra.trim()) lines.push("", seo.robotsExtra.trim());
  if (seo.indexable) lines.push("", `Sitemap: ${new URL("/sitemap.xml", site.url).href}`);
  return `${lines.join("\n")}\n`;
}
