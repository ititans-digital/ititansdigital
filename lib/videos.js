import "server-only";
import { mkdir, open, readdir, rename, stat } from "node:fs/promises";
import { databaseInUse } from "@/lib/database";
import { listFiles } from "@/lib/store";
import { dataPath } from "@/lib/store-disk";

/**
 * Testimonial videos are uploaded in the dashboard. Without a database they live in `data/testimonials`,
 * and can also be copied into that folder by hand. A video shows on the website once it is linked to a story.
 */
export const videoName = /^[a-z0-9-]+\.(mp4|webm|mov|m4v)$/;
export const maxVideoSize = 500 * 1024 * 1024;

const videoPath = (...name) => dataPath("testimonials", ...name);

/** The folder on this computer, or null when videos are in the database. */
export async function videoFolder() {
  if (databaseInUse()) return null;
  await mkdir(videoPath(), { recursive: true });
  return videoPath();
}

export const cleanName = (name) =>
  name
    .replace(/\.[^.]*$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "video";

/** Kind of video, read from the file itself. */
export function videoType(bytes) {
  if (bytes.toString("latin1", 4, 8) === "ftyp")
    return bytes.toString("latin1", 8, 10) === "qt" ? "mov" : "mp4";
  if (bytes.subarray(0, 4).toString("hex") === "1a45dfa3") return "webm";
  return null;
}

async function firstBytes(file) {
  const handle = await open(file);
  try {
    const bytes = Buffer.alloc(16);
    await handle.read(bytes, 0, 16, 0);
    return bytes;
  } finally {
    await handle.close();
  }
}

/** Every video, newest first. Names with spaces or capitals are made safe for a web address. */
export async function listVideos() {
  if (!(await videoFolder()))
    return (await listFiles("testimonials"))
      .filter(({ name }) => videoName.test(name))
      .map((file) => ({ ...file, address: `/media/${file.name}` }))
      .sort((a, b) => b.at - a.at);
  const names = await readdir(videoPath());
  const taken = new Set(names);
  const list = [];
  for (const name of names) {
    const ending = name.match(/\.(mp4|webm|mov|m4v)$/i)?.[1].toLowerCase();
    if (!ending) continue;
    let safe = name;
    try {
      if (!videoType(await firstBytes(videoPath(name)))) {
        list.push({ name, problem: "This is not a video we can show. Save it as MP4 (H.264)." });
        continue;
      }
      if (!videoName.test(name)) {
        safe = `${cleanName(name)}.${ending}`;
        for (let count = 2; taken.has(safe); count++) safe = `${cleanName(name)}-${count}.${ending}`;
        await rename(videoPath(name), videoPath(safe));
        taken.add(safe);
      }
      const { size, mtimeMs } = await stat(videoPath(safe));
      list.push({ name: safe, address: `/media/${safe}`, size, at: mtimeMs });
    } catch {
      // Windows keeps a file locked while it is being copied.
      list.push({ name, problem: "Still being copied. Reload this page in a moment." });
    }
  }
  return list.sort((a, b) => (b.at ?? Infinity) - (a.at ?? Infinity));
}
