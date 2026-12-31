import { textPlaces } from "@/lib/text-places";

/** The headings of a page text: [key, original level such as "h2"]. */
export const headingsOf = (page) =>
  Object.entries(textPlaces[page] ?? {}).flatMap(([key, [, , level]]) => (level ? [[key, level]] : []));
