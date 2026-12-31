import "server-only";
import { createHash } from "node:crypto";
import path from "node:path";
import { parse } from "node-html-parser";
import sharp from "sharp";
import { changeBlog, readBlog, short, slugOf } from "@/lib/blog";
import { cleanHtml, textOf } from "@/lib/blog-html";
import { getPages } from "@/lib/seo/pages";
import { findFile, saveFile } from "@/lib/store";

/** How far the running import is. It goes on when the dashboard is closed. */
const state = (globalThis.__blogImport ??= {
  running: false,
  total: 0,
  done: 0,
  added: 0,
  skipped: 0,
  notes: [],
});
export const importProgress = () => ({ ...state });

/** Pages of the old website, and the page that says the same on the new one. The first match counts. */
const oldPages = [
  [/^\/services\/.*search-engine-optimization/, "/services/seo"],
  [/^\/services\/.*social-media/, "/services/social"],
  [/^\/services\/website/, "/services/website"],
  [/^\/services\//, "/services"],
  [/^\/portfolio/, "/results"],
];

// A plain name. The firewall of some WordPress hosts drops names that look half like a browser.
const agent = { "user-agent": "iTitans-Blog-Import/1.0" };
const get = (address, wait = 60000) =>
  fetch(address, { headers: agent, cache: "no-store", signal: AbortSignal.timeout(wait) });

const bare = (host) => host.replace(/^www\./, "");

/** Tries again, because a small server can be busy for a moment. */
async function patiently(run) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (error) {
      if (attempt >= 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
}

/** Title and description for Google, from the top of the old page. The rest of the page isn't loaded. */
async function readHead(address) {
  const response = await get(address);
  if (!response.ok) return {};
  let html = "";
  const decoder = new TextDecoder();
  for await (const chunk of response.body) {
    html += decoder.decode(chunk, { stream: true });
    if (
      html.length > 400000 ||
      (/<title>[^<]*<\/title>/i.test(html) && /<meta[^>]+name="description"[^>]*>/i.test(html))
    )
      break;
  }
  const root = parse(
    html.match(/<title>[^<]*<\/title>|<meta[^>]+name="description"[^>]*>/gi)?.join("") ?? "",
  );
  return {
    title: root.querySelector("title")?.text.trim() ?? "",
    description: root.querySelector("meta")?.getAttribute("content")?.trim() ?? "",
  };
}

/** Copies a picture to this website, smaller and as WebP. The same picture is only copied once. */
async function copyPicture(address) {
  const last = path.basename(new URL(address).pathname);
  // Google Docs has codes instead of names.
  const base = (/\.\w+$/.test(last) && slugOf(last.replace(/\.\w+$/, "")).slice(0, 60)) || "picture";
  const name = `blog-${base}-${createHash("sha1").update(address).digest("hex").slice(0, 8)}.webp`;
  if (await findFile("media", name)) return `/media/${name}`;
  const response = await get(address);
  if (!response.ok) throw new Error(`error ${response.status}`);
  if (Number(response.headers.get("content-length")) > 25 * 1024 * 1024) throw new Error("over 25 MB");
  const bytes = await sharp(Buffer.from(await response.arrayBuffer()))
    .rotate()
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  await saveFile("media", name, bytes);
  return `/media/${name}`;
}

/** Makes a post of this website from a post of WordPress. */
async function convert(item, site, known) {
  const host = bare(site.host);
  const note = (text) => state.notes.push(`${textOf(item.title.rendered)}: ${text}`);
  const isOld = (url) => bare(url.host) === host;
  const link = (href) => {
    let url;
    try {
      url = new URL(href, item.link);
    } catch {
      return "";
    }
    if (!/^https?:$/.test(url.protocol)) return href;
    // Links to other websites are taken away and their words stay.
    if (!isOld(url)) return "";
    if (url.pathname.startsWith("/wp-content/")) return "";
    const plain = url.pathname.replace(/\/+$/, "") || "/";
    let clean;
    try {
      clean = decodeURIComponent(plain);
    } catch {
      clean = plain;
    }
    const [, slug] = clean.match(/^\/blog\/([^/]+)$/) ?? [];
    if (slug) return `/blog/${slugOf(slug)}${url.hash}`;
    const [, category] = clean.match(/^\/blog\/category\/(?:.+\/)?([^/]+)$/) ?? [];
    if (category) return `/blog/category/${slugOf(category)}`;
    if (known.has(plain)) return plain + url.hash;
    return oldPages.find(([old]) => old.test(plain))?.[1] ?? (plain.startsWith("/blog") ? "/blog" : "/");
  };
  const media = item._embedded?.["wp:featuredmedia"]?.[0];
  const addresses = new Set(
    parse(item.content.rendered)
      .querySelectorAll("img")
      .map((image) => image.getAttribute("src"))
      .filter(Boolean),
  );
  if (media?.source_url) addresses.add(media.source_url);
  const copied = new Map();
  for (const address of addresses) {
    try {
      const url = new URL(address, item.link);
      // Pictures pasted from Google Docs can disappear one day, so they are copied too. Others stay where they are.
      const isMine = isOld(url) || (url.protocol === "https:" && url.host.endsWith(".googleusercontent.com"));
      copied.set(address, isMine ? await patiently(() => copyPicture(url.href)) : url.href);
    } catch (error) {
      note(`a picture could not be copied (${error.message}): ${address}`);
    }
  }
  const head = await patiently(() => readHead(item.link)).catch(() => ({}));
  if (!head.title) note("its Google title could not be read, so the post title is used.");
  const html = cleanHtml(item.content.rendered, { link, image: (src) => copied.get(src) ?? "" });
  const terms = (item._embedded?.["wp:term"] ?? []).flat();
  const time = (text) => new Date(`${text}Z`).toISOString();
  const excerpt = short(
    textOf(item.excerpt?.rendered ?? "").replace(/(…|\[…\]|\.\.\.)$/, "…") || textOf(html),
    220,
  );
  let slug = item.slug;
  try {
    slug = decodeURIComponent(slug);
  } catch {}
  return {
    id: `wp-${item.id}`,
    from: item.link,
    slug: slugOf(slug),
    title: textOf(item.title.rendered),
    html,
    image: copied.get(media?.source_url) ?? "",
    imageText: media?.alt_text?.trim() || textOf(item.title.rendered),
    excerpt,
    seoTitle: head.title ?? "",
    description: head.description || short(excerpt),
    author: item._embedded?.author?.[0]?.name ?? "",
    categories: terms
      .filter((term) => term.taxonomy === "category" && term.slug !== "uncategorized")
      .map((term) => textOf(term.name)),
    date: time(item.date_gmt),
    modified: time(item.modified_gmt),
    draft: false,
  };
}

async function readPosts(site, page) {
  const response = await get(
    `${site.origin}/wp-json/wp/v2/posts?per_page=20&page=${page}&_embed=wp:featuredmedia,wp:term,author`,
  );
  if (!response.ok) throw new Error(`error ${response.status}`);
  const list = await response.json();
  if (!Array.isArray(list)) throw new Error("no posts");
  return {
    list,
    total: Number(response.headers.get("x-wp-total")) || list.length,
    pages: Number(response.headers.get("x-wp-totalpages")) || 1,
  };
}

async function run(site, first) {
  const known = new Set((await getPages()).map((page) => page.path));
  for (let page = 1; page <= first.pages; page++) {
    const { list } = page === 1 ? first : await patiently(() => readPosts(site, page));
    const queue = [...list];
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (queue.length) {
          const item = queue.shift();
          const { posts, removed = [] } = await readBlog();
          const slug = slugOf(item.slug.replace(/%[0-9a-f]{2}/gi, "-"));
          if (
            removed.includes(`wp-${item.id}`) ||
            posts.some((post) => post.id === `wp-${item.id}` || post.slug === slug)
          )
            state.skipped++;
          else {
            try {
              const post = await convert(item, site, known);
              await changeBlog((data) => {
                if (data.posts.some((other) => other.id === post.id || other.slug === post.slug)) return;
                data.posts.push(post);
                state.added++;
                return data;
              });
            } catch (error) {
              state.notes.push(`${item.slug}: not brought over (${error.message}).`);
            }
          }
          state.done++;
        }
      }),
    );
  }
}

/** Starts bringing in every public post of a WordPress website. Posts that are here already stay as they are. */
export async function startImport(typed) {
  if (state.running) return {};
  let site;
  try {
    site = new URL(/^https?:\/\//i.test(typed) ? typed : `https://${typed}`);
    if (!/^https?:$/.test(site.protocol) || !site.host.includes(".")) throw 0;
  } catch {
    return { problem: "Enter the address of your WordPress website, such as ititansdigital.com." };
  }
  Object.assign(state, {
    running: true,
    total: 0,
    done: 0,
    added: 0,
    skipped: 0,
    notes: [],
    at: Date.now(),
    fresh: false,
  });
  let first;
  try {
    first = await readPosts(site, 1);
  } catch {
    state.running = false;
    return {
      problem: `No WordPress posts found at ${site.host}. Check the address, and that the website is open.`,
    };
  }
  state.total = first.total;
  run(site, first)
    .catch((error) =>
      state.notes.push(`Stopped early: ${error.message}. Start again to bring over the rest.`),
    )
    .finally(() => Object.assign(state, { running: false, fresh: true }));
  return {};
}

/** True once after an import, so the website is refreshed one time. */
export function takeFresh() {
  const { fresh } = state;
  if (fresh) state.fresh = false;
  return fresh;
}
