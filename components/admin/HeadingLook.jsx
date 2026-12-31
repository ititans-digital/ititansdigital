import { useId } from "react";
import { aligns, levels, sizes } from "@/lib/headings";

const rows = [
  ["level", "Level", levels],
  ["size", "Size", sizes],
  ["align", "Position", aligns],
];

/** Level, size and side of one heading. An empty choice is the original. */
export function HeadingLook({ name, original, look = {}, onChange }) {
  const id = useId();
  const pick = (key, value) => {
    const { [key]: before, ...rest } = look;
    onChange(value ? { ...rest, [key]: value } : rest);
  };
  return (
    <div className="heading-look" role="group" aria-label={`Heading options: ${name}`}>
      {rows.map(([key, label, list]) => (
        <label key={key} htmlFor={id + key}>
          {label}
          <select
            id={id + key}
            data-heading={key}
            value={look[key] ?? ""}
            onChange={(event) => pick(key, event.target.value)}
          >
            <option value="">{key === "level" ? `${original.toUpperCase()} (original)` : "Original"}</option>
            {list
              .filter(([option]) => key !== "level" || option !== original)
              .map(([option, text]) => (
                <option key={option} value={option}>
                  {text}
                </option>
              ))}
          </select>
        </label>
      ))}
    </div>
  );
}

/** Search engines expect one H1 on a page. */
export function MainHeadingNote({ headings, looks = {} }) {
  const count = headings.filter(([key, original]) => (looks[key]?.level ?? original) === "h1").length;
  if (count === 1) return null;
  return (
    <p className="note" role="status">
      {count
        ? `This page has ${count} main headings (H1). Google expects one: choose H2 for the others.`
        : "This page has no main heading (H1). Choose H1 as the level of its most important heading. It keeps its look."}
    </p>
  );
}
