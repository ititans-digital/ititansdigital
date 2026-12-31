import "server-only";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cookieName, isSession, sameText, sign } from "@/lib/session";
import { readJson, writeJson } from "@/lib/store";

const days = 7;
const hashOf = promisify(scrypt);

export const passwordIsSet = async () => !!(await readJson("admin"));

export async function passwordMatches(password) {
  const admin = await readJson("admin");
  if (!admin || typeof password !== "string" || !password || password.length > 200) return false;
  return sameText((await hashOf(password, admin.salt, 64)).toString("hex"), admin.hash);
}

/** Saves a new password. The new secret signs out every other browser. */
export async function setPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = (await hashOf(password, salt, 64)).toString("hex");
  await writeJson("admin", { salt, hash, secret: randomBytes(32).toString("hex") });
}

export async function startSession() {
  const { secret } = await readJson("admin");
  const until = Date.now() + days * 24 * 60 * 60 * 1000;
  (await cookies()).set(cookieName, `${until}.${sign(secret, until)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: (await headers()).get("x-forwarded-proto") === "https",
    path: "/",
    expires: new Date(until),
  });
}

export const endSession = async () => (await cookies()).delete(cookieName);

export const isAdmin = async () => isSession((await cookies()).get(cookieName)?.value);

/** First line of every dashboard page and action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
