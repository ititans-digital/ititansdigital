import "server-only";
import { listFiles } from "@/lib/store";

export const pictureName = /^[a-z0-9-]+\.(png|jpg|webp)$/;

/** Kind of picture, read from the file itself. The name of a file proves nothing. */
export function pictureType(bytes) {
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "jpg";
  if (bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

/** Uploaded pictures, newest first. */
export async function listPictures() {
  return (await listFiles("media"))
    .filter(({ name }) => pictureName.test(name))
    .map((file) => ({ ...file, address: `/media/${file.name}` }))
    .sort((a, b) => b.at - a.at);
}
