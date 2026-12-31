import { Readable } from "node:stream";
import { pictureName } from "@/lib/pictures";
import { findFile, readBytes, streamFile } from "@/lib/store";
import { videoName } from "@/lib/videos";

const types = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", webm: "video/webm" };
const missing = () => new Response("Not found", { status: 404 });

/** Sends a video, or the part of it a player asks for. Safari only plays videos sent in parts. */
async function sendVideo(request, name) {
  const info = await findFile("testimonials", name);
  if (!info?.size) return missing();
  const { size } = info;
  const headers = {
    "content-type": types[name.split(".")[1]] ?? "video/mp4",
    "accept-ranges": "bytes",
    "cache-control": "public, max-age=3600",
    "last-modified": new Date(info.at).toUTCString(),
    "x-content-type-options": "nosniff",
  };
  const [, first, last] = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/) ?? [];
  let [start, end] = [0, size - 1];
  const isPart = !!(first || last);
  if (first) {
    start = Number(first);
    if (last) end = Math.min(end, Number(last));
  } else if (last) start = Math.max(0, size - Number(last));
  if (start > end)
    return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  return new Response(Readable.toWeb(streamFile("testimonials", name, start, end)), {
    status: isPart ? 206 : 200,
    headers: {
      ...headers,
      "content-length": String(end - start + 1),
      ...(isPart ? { "content-range": `bytes ${start}-${end}/${size}` } : {}),
    },
  });
}

export async function GET(request, { params }) {
  const { file } = await params;
  if (videoName.test(file)) return sendVideo(request, file);
  if (!pictureName.test(file)) return missing();
  const bytes = await readBytes("media", file);
  if (!bytes) return missing();
  return new Response(bytes, {
    headers: {
      "content-type": types[file.split(".")[1]],
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
    },
  });
}
