import { getCopy } from "@/lib/content";
import { headingStyle } from "@/lib/headings";

/**
 * A heading whose level, size and side can be changed in the dashboard. `at` says which one it is ("home.someText").
 * `level` is the original level. With another level it keeps its look: `data-as` gives it the styles of the original.
 */
export async function Heading({ at, level, look, style, children, ...rest }) {
  const [page, key] = (at ?? "").split(".");
  const chosen = look ?? (key && (await getCopy(page)).headings?.[key]) ?? {};
  const original = `h${level}`;
  const Tag = chosen.level === "text" ? "div" : chosen.level || original;
  const isStyled = chosen.size || chosen.align;
  return (
    <Tag
      {...rest}
      {...(Tag === original ? {} : { "data-as": original })}
      {...(style || isStyled ? { style: { ...style, ...headingStyle(chosen) } } : {})}
    >
      {children}
    </Tag>
  );
}
