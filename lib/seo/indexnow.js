import "server-only";
import { randomBytes } from "node:crypto";
import { getContent } from "@/lib/content";
import { getPages } from "@/lib/seo/pages";
import { readJson, updateJson } from "@/lib/store";

const fail = (problem) => ({ ok: false, problems: [problem] });

export const indexNowState = () => readJson("indexnow", { key: "", sent: null, pages: 0 });

/** The key proves that we own the website. It is public, at /indexnow.txt. */
export const indexNowKey = async () =>
  (
    await updateJson("indexnow", { key: "", sent: null, pages: 0 }, (state) =>
      state.key ? undefined : { ...state, key: randomBytes(16).toString("hex") },
    )
  )?.key ?? (await indexNowState()).key;

/** Tells Bing and the other IndexNow search engines which pages to read again. Google doesn't take part. */
export async function sendToIndexNow() {
  const { seo, site } = await getContent();
  if (!seo.indexable) return fail("The website is hidden from search engines. Turn that off first.");
  const key = await indexNowKey();
  const keyLocation = new URL("/indexnow.txt", site.url).href;
  const live = await fetch(keyLocation, { cache: "no-store", signal: AbortSignal.timeout(10000) })
    .then((response) => (response.ok ? response.text() : ""))
    .catch(() => "");
  if (live.trim() !== key)
    return fail(`This works once this website is live at ${site.url}. Nothing was sent.`);
  const urlList = (await getPages())
    .filter((page) => !page.noindex && page.inSitemap && page.canonical === page.path)
    .map((page) => new URL(page.path, site.url).href);
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(15000),
  }).catch(() => null);
  if (!response?.ok)
    return fail(`IndexNow didn’t accept the list (${response?.status ?? "no answer"}). Try again later.`);
  await updateJson("indexnow", {}, (state) => ({
    ...state,
    sent: new Date().toISOString(),
    pages: urlList.length,
  }));
  return { ok: true };
}
