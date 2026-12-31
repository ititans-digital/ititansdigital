import { revalidatePath } from "next/cache";
import { getPage } from "@/lib/seo/pages";
import { tooMany } from "@/lib/limit";
import { changedSince } from "@/lib/store";
import { addVisit } from "@/lib/visits";

const bots = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor/i;

/** Where a visit started, as a short name. Empty when the visitor came from another page here. */
function sourceOf(from, host) {
  if (!from) return "Direct";
  try {
    const name = new URL(from).hostname.replace(/^www\./, "");
    return name === host ? "" : name.slice(0, 80);
  } catch {
    return "Direct";
  }
}

export async function POST(request) {
  const done = new Response(null, { status: 204 });
  // Something was changed on another computer or server: this one makes its pages again.
  if (await changedSince().catch(() => false)) revalidatePath("/", "layout");
  if (bots.test(request.headers.get("user-agent") ?? "bot") || tooMany(request.headers, "hit", 300))
    return done;
  const text = await request.text();
  if (text.length > 4000) return done;
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return done;
  }
  const { path, from, first, missing } = body ?? {};
  if (typeof path !== "string" || !/^\/[^\s<>"]{0,200}$/.test(path) || path.startsWith("/admin")) return done;
  const known = !!(await getPage(path));
  if (known === !!missing) return done;
  const host = (request.headers.get("host") ?? "").replace(/:\d+$/, "").replace(/^www\./, "");
  addVisit({
    path,
    missing: !known,
    source: first ? sourceOf(typeof from === "string" ? from : "", host) : "",
  });
  return done;
}
