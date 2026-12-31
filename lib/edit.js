import "server-only";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { sectionName } from "@/lib/sections";
import { readJson, updateJson } from "@/lib/store";

const nothingSaved = { sections: {}, pages: {}, versions: {} };

const kept = 60;

export const readHistory = () => readJson("history", []);

/** Goes up with every save of a section, so two open tabs can't overwrite each other. */
export const versionOf = async (key) => (await readJson("content", nothingSaved)).versions?.[key] ?? 0;

/**
 * Saves changes to one or more places as one step in the history.
 * Each key is a section ("faqs") or the search settings of one page ("page:/plans").
 * `change` gets the saved value (undefined when nothing is saved) and returns the new one,
 * or undefined to go back to the original. A `version` stops the save when someone else saved first.
 */
export async function changeMany(changes, { note = "" } = {}) {
  let conflict = false;
  const before = [];
  await updateJson("content", nothingSaved, (saved) => {
    saved.versions ??= {};
    if (changes.some(({ key, version }) => version !== undefined && version !== (saved.versions[key] ?? 0))) {
      conflict = true;
      return;
    }
    for (const { key, change } of changes) {
      const [place, name] = key.startsWith("page:") ? [saved.pages, key.slice(5)] : [saved.sections, key];
      before.push({ key, before: place[name] ?? null });
      const next = change(structuredClone(place[name]));
      if (next === undefined) delete place[name];
      else place[name] = next;
      saved.versions[key] = (saved.versions[key] ?? 0) + 1;
    }
    return saved;
  });
  if (conflict)
    return {
      ok: false,
      problems: [
        "This was changed in another tab or by someone else. Reload the page to get the latest, then make your change again.",
      ],
    };
  const [first, ...also] = before;
  const name = also.length ? `${sectionName(first.key)} and ${also.length} more` : sectionName(first.key);
  await updateJson("history", [], (list) =>
    [{ id: randomUUID(), at: new Date().toISOString(), name, note, ...first, also }, ...list].slice(0, kept),
  );
  revalidatePath("/", "layout");
  return { ok: true, version: await versionOf(first.key) };
}

export const changeContent = (key, change, { version, note } = {}) =>
  changeMany([{ key, change, version }], { note });
