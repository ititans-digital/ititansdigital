import "server-only";
import { databaseInUse } from "@/lib/database";
import { database } from "@/lib/store-database";
import { disk } from "@/lib/store-disk";

/**
 * Everything the dashboard saves goes through this file: to the database when one is connected (lib/database.js),
 * and to files in the `data` folder when not.
 */
const store = () => (databaseInUse() ? database() : disk);

/** Changes to the same thing wait for each other, so two saves can never overwrite each other. */
const queues = (globalThis.__queues ??= new Map());
const isBuild = process.env.NEXT_PHASE === "phase-production-build";
let isAway = false;

/**
 * Hosting can build the website on a computer that can't reach the database.
 * The pages are then built with the first texts, and made again at the first visit (see app/api/hit).
 */
async function reading(read) {
  if (!isBuild || !databaseInUse()) return read();
  if (isAway) return null;
  try {
    return await read();
  } catch (error) {
    if (!isAway)
      console.warn(`The database can’t be reached while building (${error.code ?? error.message}).`);
    isAway = true;
    return null;
  }
}

export const readJson = async (name, fallback = null) =>
  (await reading(() => store().read(name))) ?? fallback;

/**
 * Reads, changes and saves one thing, one change at a time.
 * `change` gets its own copy and returns the new value, or undefined to leave it alone.
 */
export function updateJson(name, fallback, change) {
  const run = () => store().change(name, (value) => change(structuredClone(value ?? fallback)));
  const result = (queues.get(name) ?? Promise.resolve()).then(run, run);
  queues.set(
    name,
    result.catch(() => {}),
  );
  return result;
}

export const writeJson = (name, value) => updateJson(name, null, () => value);

/** Pictures are in the folder `media`, videos in `testimonials`. */
export const listFiles = async (folder) => (await reading(() => store().list(folder))) ?? [];
export const findFile = (folder, name) => store().find(folder, name);
export const readBytes = (folder, name) => store().bytes(folder, name);
export const streamFile = (folder, name, start, end) => store().stream(folder, name, start, end);
export const saveFile = (folder, name, from) => store().save(folder, name, from);
export const removeFile = (folder, name) => store().remove(folder, name);

const seen = (globalThis.__seen ??= { text: undefined });

/** True when texts or posts changed since the last time this was asked, also by another server or computer. */
export async function changedSince() {
  if (!databaseInUse()) return false;
  const versions = await database().versions();
  const text = `${versions.get("content")} ${versions.get("blog")}`;
  if (seen.text === text) return false;
  seen.text = text;
  return true;
}
