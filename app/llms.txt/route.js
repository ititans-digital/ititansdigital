import { getContent } from "@/lib/content";
import { getPages } from "@/lib/seo/pages";

export const dynamic = "force-dynamic";

const groups = [
  ["Main", "Main pages"],
  ["Service", "Services"],
  ["Tool", "Free tools"],
  ["Industry", "Industries"],
  ["Own page", "More"],
  ["Blog topic", "Blog topics"],
  ["Blog post", "Blog"],
];

/** A plain list of the public pages for AI tools, when it is turned on in the dashboard. */
export async function GET() {
  const { seo, site } = await getContent();
  if (!seo.llms.on || !seo.indexable) return new Response("Not found", { status: 404 });
  const pages = (await getPages()).filter((page) => !page.noindex);
  const line = (text) => text.replace(/\s+/g, " ").replace(/[[\]]/g, "");
  const text = [
    `# ${site.name}`,
    "",
    `> ${line(seo.llms.intro || seo.description)}`,
    ...groups.flatMap(([type, name]) => [
      "",
      `## ${name}`,
      "",
      ...pages
        .filter((page) => page.type === type)
        .map(
          (page) =>
            `- [${line(page.label)}](${new URL(page.path, site.url).href}): ${line(page.description)}`,
        ),
    ]),
  ].join("\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
