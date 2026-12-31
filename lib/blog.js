import "server-only";
import { textOf } from "@/lib/blog-html";
import { readJson, updateJson } from "@/lib/store";

/**
 * The posts of the blog, in `data/blog.json`. A post: id, slug, title, html, image, imageText, excerpt, seoTitle,
 * description, author, categories (names), date, modified, draft, and `from` for a post brought in from WordPress.
 */
const nothing = { posts: [] };
export const readBlog = () => readJson("blog", nothing);
export const changeBlog = (change) => updateJson("blog", nothing, change);

export const perPage = 12;

/** "Cross Platform" is at /blog/category/cross-platform. */
export const slugOf = (text) =>
  String(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f’']/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-$/, "");

export const postPath = (post) => `/blog/${post.slug}`;

/** The state of a post: a draft, planned for later, or on the website. */
export const stateOf = (post, now = Date.now()) =>
  post.draft ? "draft" : Date.parse(post.date) > now ? "planned" : "live";

let memory = { data: null, until: 0, posts: [] };

/** Posts visitors can read, newest first. The same list is returned until something changes. */
export async function livePosts() {
  const data = await readBlog();
  const now = Date.now();
  if (memory.data !== data || now >= memory.until) {
    const times = data.posts
      .filter((post) => stateOf(post, now) === "planned")
      .map((post) => Date.parse(post.date));
    memory = {
      data,
      until: Math.min(Infinity, ...times),
      posts: data.posts
        .filter((post) => stateOf(post, now) === "live")
        .sort((a, b) => b.date.localeCompare(a.date)),
    };
  }
  return memory.posts;
}

/** Categories with posts in them: [{ slug, name, count }], the largest first. */
export function categoriesOf(posts) {
  const found = new Map();
  for (const name of posts.flatMap((post) => post.categories)) {
    const slug = slugOf(name);
    const item = found.get(slug) ?? { slug, name, count: 0 };
    item.count++;
    found.set(slug, item);
  }
  return [...found.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** The same topic can be written in more than one way, such as "Wordpress" and "WordPress". */
export const isAbout = (post, slug) => post.categories.some((name) => slugOf(name) === slug);

export const showDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    timeZone: "America/Chicago",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export const minutesOf = (html) => Math.max(1, Math.round(textOf(html).split(" ").length / 220));

/** Cuts text at a word. */
export function short(text, length = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= length) return clean;
  return `${clean
    .slice(0, length - 1)
    .replace(/\s+\S*$/, "")
    .replace(/[,.;:]$/, "")}…`;
}

/** Up to three other posts about the same thing. */
export const relatedTo = (post, posts) =>
  posts
    .filter((item) => item.id !== post.id)
    .map((item) => [post.categories.filter((name) => isAbout(item, slugOf(name))).length, item])
    .sort((a, b) => b[0] - a[0])
    .slice(0, 3)
    .map(([, item]) => item);
