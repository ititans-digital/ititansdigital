import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { readJson } from "@/lib/store";

export const cookieName = "ititans-admin";

export const sameText = (a, b) => {
  const [first, second] = [Buffer.from(a), Buffer.from(b)];
  return first.length === second.length && timingSafeEqual(first, second);
};

export const sign = (secret, until, use = "admin") =>
  createHmac("sha256", secret).update(`${use} ${until}`).digest("base64url");

async function isValid(token, use) {
  const [until, signature] = (token ?? "").split(".");
  if (!signature || !(Number(until) > Date.now())) return false;
  const admin = await readJson("admin");
  return !!admin && sameText(signature, sign(admin.secret, until, use));
}

export const isSession = (token) => isValid(token, "admin");

/** Lets the site check read pages while the website is closed. */
export const checkHeader = "x-ititans-check";
export const isCheck = (token) => isValid(token, "check");
export async function checkToken() {
  const admin = await readJson("admin");
  const until = Date.now() + 60 * 1000;
  return admin ? `${until}.${sign(admin.secret, until, "check")}` : "";
}
