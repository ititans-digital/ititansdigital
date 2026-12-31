import "server-only";
import { parse } from "node-html-parser";
import { checkPageSeo, scoreOf } from "@/lib/seo/checks";
import { getContent } from "@/lib/content";
import { getPages } from "@/lib/seo/pages";
import { checkHeader, checkToken } from "@/lib/session";
import { readJson, updateJson } from "@/lib/store";

const base = () => `http://localhost:${process.env.PORT || 3000}`;

const plain = (node) =>
  node.text
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const decoded = (text) =>
  text.replace(
    /&(amp|#x27|#39|quot|lt|gt);/g,
    (match, name) => ({ amp: "&", "#x27": "'", "#39": "'", quot: '"', lt: "<", gt: ">" })[name],
  );

/** Reads one page the way a search engine does. */
async function readPage(path) {
  const started = Date.now();
  try {
    const response = await fetch(base() + path, {
      headers: { "user-agent": "iTitans-Audit-Bot", [checkHeader]: await checkToken() },
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    const html = await response.text();
    const ms = Date.now() - started;
    if (response.status !== 200) return { status: response.status };
    const root = parse(html, { blockTextElements: { script: true, style: false } });
    const schema = [];
    let badSchema = false;
    for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
      try {
        const type = JSON.parse(script.textContent)["@type"];
        schema.push([type].flat().join(" "));
      } catch {
        badSchema = true;
      }
    }
    const links = [
      ...new Set(
        root
          .querySelectorAll("a[href]")
          .map((link) => decoded(link.getAttribute("href")))
          .filter((href) => /^\/(?!\/)/.test(href))
          .map((href) => href.split(/[?#]/)[0].replace(/(.)\/$/, "$1")),
      ),
    ];
    const main = root.querySelector("main") ?? root;
    // The drawn phone screens are pictures, not page text.
    main.querySelectorAll(".fone, script, svg").forEach((item) => item.remove());
    main
      .querySelectorAll("p, li, h1, h2, h3, h4, dt, dd, td, th, summary, button, a, div, span")
      .forEach((item) => item.insertAdjacentHTML("afterend", " "));
    const headings = main.querySelectorAll("h1, h2, h3, h4, h5, h6");
    let level = 0;
    let skipped = "";
    for (const heading of headings) {
      const next = Number(heading.tagName[1]);
      if (level && next > level + 1 && !skipped) skipped = decoded(plain(heading)).slice(0, 60);
      level = next;
    }
    const text = decoded(plain(main));
    return {
      status: 200,
      ms,
      kb: Math.round(html.length / 1024),
      h1: headings.filter((item) => item.tagName === "H1").map((item) => decoded(plain(item))),
      outline: headings
        .slice(0, 80)
        .map((item) => [Number(item.tagName[1]), decoded(plain(item)).slice(0, 160)]),
      skipped,
      words: text ? text.split(" ").length : 0,
      text: text.slice(0, 20000),
      noAlt: main.querySelectorAll("img").filter((image) => image.getAttribute("alt") === undefined).length,
      links,
      schema,
      badSchema,
    };
  } catch {
    return { status: 0 };
  }
}

/** Reads the given pages (or all of them) and saves what was found. */
export async function runAudit(paths) {
  const pages = await getPages();
  const list = paths ?? pages.map((page) => page.path);
  const found = {};
  const queue = [...list];
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (queue.length) {
        const path = queue.shift();
        found[path] = await readPage(path);
      }
    }),
  );
  // Links to addresses that aren't pages: check that they work, for example a redirect.
  const known = new Set(pages.map((page) => page.path));
  const others = [...new Set(Object.values(found).flatMap((facts) => facts.links ?? []))].filter(
    (link) => !known.has(link),
  );
  const links = {};
  for (const link of others.slice(0, 200)) links[link] = (await readPage(link)).status;
  await updateJson("audit", { at: null, pages: {}, links: {} }, (audit) => ({
    at: paths ? audit.at : new Date().toISOString(),
    pages: paths ? { ...audit.pages, ...found } : found,
    links: paths ? { ...audit.links, ...links } : links,
  }));
}

const group = (pages, key) => {
  const map = new Map();
  for (const page of pages) if (!page.noindex) map.set(page[key], [...(map.get(page[key]) ?? []), page.path]);
  return map;
};

let memory = {};

/** Every page with its checks and score, from its current settings and the last audit. */
export async function getReport() {
  const [pages, audit, { seo }] = await Promise.all([
    getPages(),
    readJson("audit", { at: null, pages: {}, links: {} }),
    getContent(),
  ]);
  if (memory.pages === pages && memory.audit === audit) return memory.report;
  const titles = group(pages, "title");
  const descriptions = group(pages, "description");
  const phrases = new Map();
  for (const page of pages)
    if (!page.noindex && page.keyword)
      phrases.set(page.keyword.toLowerCase(), [
        ...(phrases.get(page.keyword.toLowerCase()) ?? []),
        page.path,
      ]);
  const inbound = {};
  const from = {};
  for (const [path, facts] of Object.entries(audit.pages))
    for (const link of facts.links ?? [])
      if (link !== path) {
        inbound[link] = (inbound[link] ?? 0) + 1;
        (from[link] ??= []).push(path);
      }
  const known = new Set(pages.map((page) => page.path));
  const isBroken = (link) =>
    !known.has(link) && link in audit.links && !(audit.links[link] >= 200 && audit.links[link] < 400);
  const list = pages.map((page) => {
    const facts = audit.pages[page.path] ?? null;
    const others = {
      sameTitle: (titles.get(page.title) ?? []).filter((path) => path !== page.path),
      sameDescription: (descriptions.get(page.description) ?? []).filter((path) => path !== page.path),
      samePhrase: (phrases.get(page.keyword.toLowerCase()) ?? []).filter((path) => path !== page.path),
      inbound: audit.at ? (inbound[page.path] ?? 0) : undefined,
      broken: (facts?.links ?? []).filter(isBroken),
    };
    const checks = checkPageSeo(page, facts, others);
    return { ...page, facts, others, checks, score: scoreOf(checks) };
  });
  const scored = list.filter((page) => !page.noindex);
  const report = {
    at: audit.at,
    pages: list,
    score: Math.round(scored.reduce((sum, page) => sum + page.score, 0) / Math.max(1, scored.length)),
    hidden: !seo.indexable,
    from,
  };
  memory = { pages, audit, report };
  return report;
}
