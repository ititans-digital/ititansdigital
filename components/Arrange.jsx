import { Children } from "react";
import { getContent } from "@/lib/content";
import { wholeLayout } from "@/lib/page-sections";

/** Shows the parts of a page in the order saved in the dashboard. Each part has its id as key; the rest stays last. */
export async function Arrange({ page, children }) {
  const { layouts } = await getContent();
  const list = Children.toArray(children);
  const partOf = (id) => list.find((item) => item.key === `.$${id}`);
  const rows = wholeLayout(page, layouts[page]);
  const parts = rows.map(([id]) => partOf(id));
  return [
    ...rows.filter(([, shown]) => shown).map(([id]) => partOf(id)),
    ...list.filter((item) => !parts.includes(item)),
  ];
}
