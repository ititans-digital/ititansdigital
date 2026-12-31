import { pageSections } from "@/lib/page-sections";
import { sections } from "@/lib/sections";

/** Kinds of page that share one text, with their kind on the search screens. */
const many = { service: "Service", industry: "Industry", tool: "Tool" };

const searchOf = (path) => `/admin/seo/page?path=${encodeURIComponent(path)}`;

/** Links of the tabs of a page, from its text section such as "copy.home" or "services?item=seo". */
export function tabsFor(edit, path) {
  if (edit.startsWith("/")) return { text: edit, search: searchOf(path) };
  const key = edit.startsWith("copy.") ? edit.slice(5) : "";
  const section = sections.find((item) => item.key === edit);
  const isPage = section?.area === "Pages" && key !== "notFound";
  return {
    text: `/admin/content/${edit}`,
    sections: Object.hasOwn(pageSections, key) && `/admin/sections?page=${key}`,
    search: path
      ? searchOf(path)
      : many[key]
        ? `/admin/seo?type=${many[key]}`
        : isPage && searchOf(section.view),
  };
}
