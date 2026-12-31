"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { databaseInUse, databaseProblem } from "@/lib/database";
import { lookInside, moveIn, moveOut, moveProgress } from "@/lib/database-move";

const fail = (...problems) => ({ ok: false, problems });

function read(form) {
  const text = (key) => String(form?.[key] ?? "").trim();
  const settings = {
    host: text("host")
      .replace(/^\w+:\/\//, "")
      .replace(/[:/].*$/, ""),
    port: Number(text("port")) || 3306,
    name: text("name"),
    user: text("user"),
    password: String(form?.password ?? ""),
  };
  const missing = [
    ["host", "the host name"],
    ["name", "the database name"],
    ["user", "the username"],
    ["password", "the password"],
  ].filter(([key]) => !settings[key]);
  if (missing.length) return { problem: `Fill in ${missing.map(([, name]) => name).join(", ")}.` };
  if (!/^[\w.-]+$/.test(settings.host) || settings.port > 65535)
    return { problem: "The host name looks like srv123.hstgr.io, without spaces." };
  return { settings };
}

export async function testDatabase(form) {
  await requireAdmin();
  const { settings, problem } = read(form);
  if (problem) return fail(problem);
  try {
    return { ok: true, found: await lookInside(settings) };
  } catch (error) {
    return fail(databaseProblem(error));
  }
}

/** `how` is "copy" (this computer goes to the database) or "keep" (the database stays as it is). */
export async function startDatabase(form, how) {
  await requireAdmin();
  if (databaseInUse()) return fail("A database is connected already.");
  const { settings, problem } = read(form);
  if (problem) return fail(problem);
  if (how !== "copy" && how !== "keep") return fail("Choose what to do with the data.");
  return moveIn(settings, how === "copy") ? { ok: true } : fail("The data is being moved already.");
}

export async function leaveDatabase() {
  await requireAdmin();
  if (databaseInUse()?.from !== "dashboard") return fail("This connection is set on the hosting.");
  return moveOut() ? { ok: true } : fail("The data is being moved already.");
}

export async function databaseProgress() {
  await requireAdmin();
  const progress = moveProgress();
  if (progress.ready) revalidatePath("/", "layout");
  return progress;
}
