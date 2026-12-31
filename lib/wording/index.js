/**
 * Text written inside forms, calculators and phone drawings can be changed in the dashboard.
 * Files that start with `@jsxImportSource @/lib/wording` build their elements through jsx-runtime.js here,
 * which looks every text up in this list just before it is shown.
 */
const empty = { rows: null, exact: new Map(), patterns: [] };
const now = () => globalThis.__wording ?? empty;

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Called with the saved list on the server and again in the browser, before anything is shown. */
export function setWording(rows) {
  if (now().rows === rows) return;
  const exact = new Map();
  const patterns = [];
  for (const [from, to] of rows) {
    if (!/\{\d\}/.test(from)) {
      exact.set(from, to);
      continue;
    }
    const order = [];
    const form = from
      .split(/(\{\d\})/)
      .map((part) => (/^\{\d\}$/.test(part) ? (order.push(part), "([\\s\\S]*?)") : escaped(part)))
      .join("");
    patterns.push([new RegExp(`^${form}$`), order, to]);
  }
  globalThis.__wording = { rows, exact, patterns };
}

export const isReworded = () => now().exact.size > 0 || now().patterns.length > 0;

/** The saved wording of a text, or the text itself. Spaces around it stay. */
export function say(text) {
  const { exact, patterns } = now();
  const core = text.trim();
  if (!core) return text;
  let next = exact.get(core);
  if (next === undefined)
    for (const [form, order, to] of patterns) {
      const found = core.match(form);
      if (!found) continue;
      next = to.replace(/\{\d\}/g, (name) => (order.includes(name) ? found[order.indexOf(name) + 1] : name));
      break;
    }
  if (next === undefined) return text;
  const start = text.indexOf(core);
  return text.slice(0, start) + next + text.slice(start + core.length);
}
