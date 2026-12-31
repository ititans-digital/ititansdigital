import { NextResponse } from "next/server";
import { closedPage } from "@/lib/closed";
import { checkHeader, cookieName, isCheck, isSession } from "@/lib/session";
import { readJson } from "@/lib/store";

const clean = (path) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Closed for everyone except the dashboard, the site check and customers with a payment link. */
const isShut = async (request, path) =>
  !/^\/pay\//.test(path) &&
  !(await isSession(request.cookies.get(cookieName)?.value)) &&
  !(await isCheck(request.headers.get(checkHeader)));

/** Shows the closed page when the website is closed, and sends visitors from old addresses to new ones. */
export async function proxy(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();
  const saved = await readJson("content").catch(() => null);
  const path = clean(request.nextUrl.pathname);
  if (saved?.sections.status?.closed === true && (await isShut(request, path)))
    return new NextResponse(closedPage(saved.sections), {
      status: 503,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "retry-after": "3600",
      },
    });
  const rule = saved?.sections.redirects?.find((item) => clean(item.from) === path);
  if (!rule) return NextResponse.next();
  const target = new URL(rule.to, request.nextUrl);
  if (!target.search) target.search = request.nextUrl.search;
  return NextResponse.redirect(target, rule.permanent ? 308 : 307);
}

export const config = {
  matcher: ["/((?!_next/|admin|api/|media/|fonts/|.*\\.(?:png|jpg|webp|ico|js|css|txt|xml)$).*)"],
};
