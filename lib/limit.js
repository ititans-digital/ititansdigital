import "server-only";

const visits = (globalThis.__limits ??= new Map());

/** Address of the visitor. Behind a host's proxy it is the last one that proxy added. */
export const addressOf = (headers) => headers.get("x-forwarded-for")?.split(",").at(-1).trim() ?? "local";

/** True when one visitor has done the same thing more than `limit` times in 10 minutes. */
export function tooMany(headers, action, limit) {
  const now = Date.now();
  const key = `${action} ${addressOf(headers)}`;
  const entry = visits.get(key);
  if (!entry || entry.until < now) {
    if (visits.size > 10000) for (const [name, { until }] of visits) if (until < now) visits.delete(name);
    visits.set(key, { count: 1, until: now + 10 * 60 * 1000 });
    return false;
  }
  return ++entry.count > limit;
}
