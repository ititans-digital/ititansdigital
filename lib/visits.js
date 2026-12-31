import "server-only";
import { updateJson } from "@/lib/store";

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());

const add = (counts, key, limit) => {
  const known = Object.hasOwn(counts, key) || Object.keys(counts).length < limit;
  const name = known ? key : "(other)";
  counts[name] = (counts[name] ?? 0) + 1;
};

const waiting = (globalThis.__visits ??= { list: [], timer: null });

/** Views are collected for a few seconds and saved together, to spare the disk. */
export function addVisit(visit) {
  if (waiting.list.length < 5000) waiting.list.push({ ...visit, day: today() });
  waiting.timer ??= setTimeout(() => {
    waiting.timer = null;
    saveVisits().catch(console.error);
  }, 3000);
}

export async function saveVisits() {
  const list = waiting.list.splice(0);
  if (!list.length) return;
  await updateJson("stats", { days: {}, missing: {} }, (stats) => {
    for (const { day, path, source, missing } of list) {
      if (missing) {
        if (!Object.hasOwn(stats.missing, path) && Object.keys(stats.missing).length >= 300) continue;
        stats.missing[path] = {
          count: (stats.missing[path]?.count ?? 0) + 1,
          last: new Date().toISOString(),
        };
        continue;
      }
      const entry = (stats.days[day] ??= { views: 0, visits: 0, pages: {}, sources: {} });
      entry.views++;
      add(entry.pages, path, 400);
      if (source) {
        entry.visits++;
        add(entry.sources, source, 100);
      }
    }
    const days = Object.keys(stats.days).sort();
    for (const old of days.slice(0, -400)) delete stats.days[old];
    return stats;
  });
}
