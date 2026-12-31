import "server-only";
import { createReadStream } from "node:fs";
import { copyFile, mkdir, readdir, readFile, rename, rm, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

/** Everything in files in the `data` folder of this computer. */
export const dataPath = (...parts) =>
  path.join(/* turbopackIgnore: true */ process.env.DATA_DIR || path.join(process.cwd(), "data"), ...parts);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const missing = (error) => {
  if (error.code === "ENOENT") return null;
  throw error;
};

/** Windows refuses for a moment while another reader has the file open. */
async function swap(temporary, file) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await rename(temporary, file);
    } catch (error) {
      if (attempt >= 9 || !["EPERM", "EACCES", "EBUSY"].includes(error.code)) throw error;
      await wait(20 * (attempt + 1));
    }
  }
}

const cache = (globalThis.__diskCache ??= new Map());

export const disk = {
  /** The saved value, or null when nothing was saved. */
  async read(name) {
    const file = dataPath(`${name}.json`);
    const info = await stat(file).catch(missing);
    if (!info) return null;
    const version = `${info.mtimeMs}-${info.size}`;
    const cached = cache.get(file);
    if (cached?.version === version) return cached.value;
    const value = JSON.parse(await readFile(file, "utf8"));
    cache.set(file, { version, value });
    return value;
  },

  /** Writes a new file, then swaps it in, so a crash never leaves half a file. */
  async write(name, value) {
    const file = dataPath(`${name}.json`);
    await mkdir(path.dirname(file), { recursive: true });
    const temporary = `${file}.${process.pid}.tmp`;
    await writeFile(temporary, JSON.stringify(value, null, 1));
    await swap(temporary, file);
    cache.delete(file);
  },

  async change(name, change) {
    const next = await change(await disk.read(name));
    if (next !== undefined) await disk.write(name, next);
    return next;
  },

  async names() {
    const files = await readdir(dataPath()).catch(missing);
    // The password of the database itself stays on this computer.
    return (files ?? [])
      .filter((file) => /^[a-z]+\.json$/.test(file) && file !== "database.json")
      .map((file) => file.slice(0, -5));
  },

  /** Files of a folder: [{ name, size, at }]. */
  async list(folder) {
    const names = (await readdir(dataPath(folder)).catch(missing)) ?? [];
    const list = await Promise.all(
      names.map(async (name) => {
        const info = await stat(dataPath(folder, name)).catch(missing);
        return info?.isFile() ? { name, size: info.size, at: info.mtimeMs } : null;
      }),
    );
    return list.filter(Boolean);
  },

  async find(folder, name) {
    const info = await stat(dataPath(folder, name)).catch(missing);
    return info?.isFile() ? { name, size: info.size, at: info.mtimeMs } : null;
  },

  bytes: (folder, name) => readFile(dataPath(folder, name)).catch(missing),

  stream: (folder, name, start, end) => createReadStream(dataPath(folder, name), { start, end }),

  /** `from` is the bytes, or the path of a file that is copied. */
  async save(folder, name, from) {
    await mkdir(dataPath(folder), { recursive: true });
    const file = dataPath(folder, name);
    const temporary = `${file}.${process.pid}.part`;
    try {
      if (typeof from === "string") await copyFile(from, temporary);
      else await writeFile(temporary, from);
      await swap(temporary, file);
    } catch (error) {
      await rm(temporary, { force: true });
      throw error;
    }
  },

  remove: (folder, name) => unlink(dataPath(folder, name)).catch(missing),
};
