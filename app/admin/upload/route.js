import { randomBytes } from "node:crypto";
import { createWriteStream } from "node:fs";
import { unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { isAdmin } from "@/lib/auth";
import { databaseProblem } from "@/lib/database";
import { saveFile } from "@/lib/store";
import { cleanName, maxVideoSize, videoType } from "@/lib/videos";

const fail = (problem, status = 400) => Response.json({ ok: false, problem }, { status });

/** Saves one video. It goes through a temporary file, so a large file doesn't fill the memory. */
export async function PUT(request) {
  if (!(await isAdmin())) return fail("Sign in first.", 401);
  const from = request.headers.get("origin");
  if (from && new URL(from).host !== (request.headers.get("x-forwarded-host") ?? request.headers.get("host")))
    return fail("Upload from the dashboard.", 403);
  if (!request.body) return fail("Choose a video first.");
  if (Number(request.headers.get("content-length")) > maxVideoSize)
    return fail("The video is over 500 MB.", 413);
  const temporary = path.join(tmpdir(), `ititans-${randomBytes(8).toString("hex")}.part`);
  let size = 0;
  let type;
  const check = new Transform({
    transform(chunk, encoding, done) {
      if (!size) type = videoType(chunk);
      size += chunk.length;
      if (!type) return done(new Error("Use an MP4, MOV or WebM video."));
      if (size > maxVideoSize) return done(new Error("The video is over 500 MB."));
      done(null, chunk);
    },
  });
  try {
    await pipeline(Readable.fromWeb(request.body), check, createWriteStream(temporary));
    if (!size) throw new Error("The video is empty.");
    const given = new URL(request.url).searchParams.get("name") ?? "";
    const name = `${cleanName(given)}-${randomBytes(3).toString("hex")}.${type}`;
    try {
      await saveFile("testimonials", name, temporary);
    } catch (error) {
      console.error(error);
      return fail(
        error.sqlState ? databaseProblem(error) : "The video could not be saved. Please try again.",
      );
    }
    return Response.json({ ok: true, name });
  } catch (error) {
    return fail(error.code ? "The upload stopped. Please try again." : error.message);
  } finally {
    await unlink(temporary).catch(() => {});
  }
}
