import "server-only";
import { randomBytes } from "node:crypto";
import { createWriteStream } from "node:fs";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { isDeepStrictEqual } from "node:util";
import { databaseInUse, databaseProblem, openPool, useDatabase } from "@/lib/database";
import { pictureName } from "@/lib/pictures";
import { databaseStore } from "@/lib/store-database";
import { dataPath, disk } from "@/lib/store-disk";
import { videoName } from "@/lib/videos";

const state = (globalThis.__move ??= { busy: false, done: 0, total: 0, text: "", problem: "", ready: false });
export const moveProgress = () => ({ ...state });

const folders = [
  ["media", pictureName],
  ["testimonials", videoName],
];
const filesOf = async (store) =>
  (
    await Promise.all(
      folders.map(async ([folder, right]) =>
        (await store.list(folder))
          .filter(({ name }) => right.test(name))
          .map((file) => ({ ...file, folder })),
      ),
    )
  ).flat();
const keyOf = ({ folder, name, size }) => `${folder}/${name}/${size}`;

/** Videos can be large, so they pass through a file and not through the memory. */
async function copyFile(from, to, { folder, name, size }) {
  if (folder === "media") {
    const bytes = await from.bytes(folder, name);
    if (bytes?.length !== size) throw new Error(`${name} could not be read.`);
    return to.save(folder, name, bytes);
  }
  if (from === disk) return to.save(folder, name, dataPath(folder, name));
  const temporary = path.join(tmpdir(), `ititans-${randomBytes(8).toString("hex")}.part`);
  try {
    if (size) await pipeline(from.stream(folder, name, 0, size - 1), createWriteStream(temporary));
    await to.save(folder, name, temporary);
  } finally {
    await rm(temporary, { force: true });
  }
}

/** Copies everything, then reads it back to be sure that nothing is missing. */
async function copyAll(from, to) {
  const there = new Set((await filesOf(to)).map(keyOf));
  const files = await filesOf(from);
  const queue = files.filter((file) => !there.has(keyOf(file)));
  const names = await from.names();
  Object.assign(state, { done: 0, total: queue.length + names.length, text: "Copying pictures and videos" });
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (queue.length) {
        await copyFile(from, to, queue.shift());
        state.done++;
      }
    }),
  );
  state.text = "Copying texts, posts and leads";
  for (const name of names) {
    await to.write(name, await from.read(name));
    state.done++;
  }
  for (const name of await to.names()) if (!names.includes(name)) await to.write(name, null);
  state.text = "Checking that everything arrived";
  const arrived = new Set((await filesOf(to)).map(keyOf));
  const lost = files.filter((file) => !arrived.has(keyOf(file)));
  // Visits are counted all the time, so they may differ.
  for (const name of names)
    if (name !== "stats" && !isDeepStrictEqual(await to.read(name), await from.read(name)))
      lost.push({ name });
  if (lost.length) throw new Error(`These did not arrive: ${lost.map(({ name }) => name).join(", ")}`);
}

/** Connects, and tells what is in the database already. */
export async function lookInside(settings) {
  const { pool, secure } = await openPool(settings);
  try {
    const store = databaseStore(() => pool);
    const names = await store.names();
    const [blog, leads] = [await store.read("blog"), await store.read("leads")];
    return {
      secure,
      hasData: names.includes("admin"),
      posts: blog?.posts.length ?? 0,
      leads: leads?.leads.length ?? 0,
      files: (await filesOf(store)).length,
    };
  } finally {
    await pool.end().catch(() => {});
  }
}

function start(run) {
  if (state.busy) return false;
  Object.assign(state, { busy: true, done: 0, total: 0, text: "Connecting", problem: "", ready: false });
  run()
    .then(
      () => {
        state.ready = true;
      },
      (error) => {
        console.error("Moving the data stopped:", error.message);
        state.problem = error.code ? databaseProblem(error) : error.message;
      },
    )
    .finally(() => {
      state.busy = false;
    });
  return true;
}

/** Copies this computer to the database (or takes the database as it is), and uses the database from then on. */
export const moveIn = (settings, copy) =>
  start(async () => {
    const { pool, secure } = await openPool(settings);
    try {
      if (copy)
        await copyAll(
          disk,
          databaseStore(() => pool),
        );
    } finally {
      await pool.end().catch(() => {});
    }
    await useDatabase({ ...settings, secure });
  });

/** Copies the database back to the files of this computer, and uses those from then on. */
export const moveOut = () =>
  start(async () => {
    const { pool } = await openPool(databaseInUse());
    try {
      await copyAll(
        databaseStore(() => pool),
        disk,
      );
    } finally {
      await pool.end().catch(() => {});
    }
    await useDatabase(null);
  });

/** Numbers for the dashboard. */
export async function databaseFacts() {
  const { pool } = await openPool(databaseInUse());
  try {
    const store = databaseStore(() => pool);
    const files = await filesOf(store);
    // The size that MySQL itself reports is a guess that can be hours old.
    const [[{ size }]] = await pool.query(
      "SELECT COALESCE(SUM(LENGTH(value)), 0) + (SELECT COALESCE(SUM(size), 0) FROM ititans_files) AS size FROM ititans_data",
    );
    return {
      posts: (await store.read("blog"))?.posts.length ?? 0,
      leads: (await store.read("leads"))?.leads.length ?? 0,
      pictures: files.filter(({ folder }) => folder === "media").length,
      videos: files.filter(({ folder }) => folder === "testimonials").length,
      size: Number(size),
    };
  } finally {
    await pool.end().catch(() => {});
  }
}
