import { cleanHeadings } from "@/lib/headings";

/** What one item looks like, for lists that start empty. Other empty lists hold text. */
const block = {
  kind: "text",
  background: "white",
  heading: "",
  headingLevel: "",
  headingSize: "",
  headingAlign: "",
  text: "",
  picture: "",
  pictureText: "",
  button: "",
  buttonTo: "",
};
const examples = {
  redirects: { from: "", to: "", permanent: true },
  metaTags: ["", ""],
  wording: ["", ""],
  blocks: block,
  ownPages: {
    id: "",
    name: "",
    show: true,
    heading: "",
    headingSize: "",
    headingAlign: "",
    intro: "",
    background: "purple",
    button: "",
    buttonTo: "",
    blocks: [block],
  },
};

/** Numbers that may be left empty. */
const optionalNumbers = new Set(["leadCost", "jobRate", "jobValue"]);

/**
 * Fits a saved value to the shape of the original, so a bad save can never break a page.
 * Lists may be any length, but a list inside a list is one row with a fixed number of cells.
 */
export function conform(original, value, key = "", isRow = false) {
  if (key === "headings") return cleanHeadings(value);
  if (optionalNumbers.has(key)) {
    return value === "" || value == null || !Number.isFinite(Number(value)) ? null : Number(value);
  }
  if (typeof original === "string") return typeof value === "string" ? value.slice(0, 20000) : original;
  if (typeof original === "number") {
    return value !== "" && value != null && Number.isFinite(Number(value)) ? Number(value) : original;
  }
  if (typeof original === "boolean") return typeof value === "boolean" ? value : original;
  if (Array.isArray(original)) {
    if (!Array.isArray(value)) return original;
    if (isRow) return original.map((cell, index) => conform(cell, value[index]));
    const example = original[0] ?? examples[key] ?? "";
    return value.slice(0, 1000).map((item) => conform(example, item, "", true));
  }
  if (original && typeof original === "object") {
    const source = value && typeof value === "object" ? value : {};
    return Object.fromEntries(
      Object.entries(original).map(([name, item]) => [name, conform(item, source[name], name)]),
    );
  }
  return original;
}

const emptied = (value, isRow) => {
  if (Array.isArray(value)) return isRow ? value.map((cell) => emptied(cell)) : [];
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, emptied(item)]));
  }
  return typeof value === "string" ? "" : typeof value === "number" ? 0 : value;
};

/** A new, empty item for a list. */
export const emptyItem = (list, key) =>
  key === "blocks" ? { ...block } : emptied(list[0] ?? examples[key] ?? "", true);
