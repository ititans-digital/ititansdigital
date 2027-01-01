import "server-only";
import { conform } from "@/lib/conform";
import { defaults } from "@/lib/defaults";
import { formFacts, wholeFields } from "@/lib/forms";
import { tradesFrom } from "@/lib/settings";
import { readJson } from "@/lib/store";
import { fill } from "@/lib/text";
import { setWording } from "@/lib/wording";

const nothingSaved = { sections: {}, pages: {}, versions: {} };

const phoneLink = (phone) => {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? "1" : ""}${digits}`;
};

let memory = { saved: null, content: null };

/** What the dashboard has saved: whole sections, plus search settings for single pages. */
export const readSaved = () => readJson("content", nothingSaved);

/** The defaults from the code with the saved changes on top. */
export function contentFrom(saved) {
  const content = Object.fromEntries(
    Object.entries(defaults).map(([key, original]) => [
      key,
      key in saved.sections ? conform(original, saved.sections[key], key) : original,
    ]),
  );
  content.site = { ...content.site, phoneHref: phoneLink(content.site.phone) };
  content.settings = { ...content.settings, trades: tradesFrom(content.industries) };
  content.forms = Object.fromEntries(
    Object.keys(formFacts).map((id) => {
      const form = content[`form.${id}`];
      return [id, { ...form, fields: wholeFields(id, form.fields) }];
    }),
  );
  content.pages = saved.pages ?? {};
  return content;
}

/** Everything the website shows. */
export async function getContent() {
  const saved = await readSaved();
  if (memory.saved !== saved) memory = { saved, content: contentFrom(saved) };
  setWording(memory.content.wording);
  return memory.content;
}

/** Fills in {count}: how many kinds of business we make the promise to. Takes a text, or lists and groups of texts. */
export async function withCount(text) {
  const { settings } = await getContent();
  const count = settings.trades.filter((trade) => trade.promise).length;
  const put = (value) => {
    if (typeof value === "string") return fill(value, { count });
    if (Array.isArray(value)) return value.map(put);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, put(item)]));
  };
  return put(text);
}

/** The text of one page or block. */
export const getCopy = async (group) => (await getContent())[`copy.${group}`];
