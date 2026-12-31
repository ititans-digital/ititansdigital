/** Puts values into text: fill("Plans for {who}", { who: "plumbers" }). */
export const fill = (text, values) =>
  text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));
