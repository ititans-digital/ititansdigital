"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { changeBlog, postPath, readBlog, short, slugOf, stateOf } from "@/lib/blog";
import { cleanHtml, textOf } from "@/lib/blog-html";
import { importProgress, startImport, takeFresh } from "@/lib/blog-import";
import { isAddress } from "@/lib/address";
import { checkSection } from "@/lib/check";
import { getContent } from "@/lib/content";
import { changeMany } from "@/lib/edit";

const fail = (...problems) => ({ ok: false, problems });
const dayOf = (date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date(date));

/** The chosen day keeps the time it had. Today means now, and another day means the morning. */
function dateFor(day, before) {
  if (before && dayOf(before) === day) return before;
  if (dayOf(Date.now()) === day) return new Date().toISOString();
  return `${day}T14:00:00.000Z`;
}

/** Saves a new or changed post. `modified` is the version the editor started from. */
export async function savePost(id, value, modified) {
  await requireAdmin();
  const text = (key, length) => (typeof value?.[key] === "string" ? value[key].trim().slice(0, length) : "");
  const { posts } = await readBlog();
  const old = id ? posts.find((post) => post.id === id) : null;
  if (id && !old) return fail("This post no longer exists.");
  const post = {
    ...old,
    id: old?.id ?? `post-${randomBytes(5).toString("hex")}`,
    title: text("title", 300),
    slug: text("slug", 100).toLowerCase() || slugOf(text("title", 300)),
    html: cleanHtml(typeof value?.html === "string" ? value.html.slice(0, 600000) : ""),
    image: text("image", 500),
    imageText: text("imageText", 300),
    excerpt: text("excerpt", 400),
    seoTitle: text("seoTitle", 300),
    description: text("description", 1000),
    author: text("author", 100),
    categories: [],
    draft: value?.draft !== false,
    modified: new Date().toISOString(),
  };
  const used = new Set();
  for (const name of Array.isArray(value?.categories) ? value.categories.slice(0, 20) : []) {
    const clean = String(name).trim().slice(0, 60);
    const slug = slugOf(clean);
    if (!slug || used.has(slug)) continue;
    used.add(slug);
    // One spelling for each topic, the first one that was used.
    const known = posts.flatMap((item) => item.categories).find((item) => slugOf(item) === slug);
    post.categories.push(known ?? clean);
  }
  const words = textOf(post.html);
  if (!post.excerpt) post.excerpt = short(words, 220);
  if (!post.description) post.description = short(post.excerpt);
  const day = text("day", 10);
  const problems = [];
  if (!post.title) problems.push("Write a title.");
  if (post.title && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug))
    problems.push("The address may only have small letters, numbers and dashes.");
  if (
    ["page", "category"].includes(post.slug) ||
    posts.some((item) => item.slug === post.slug && item.id !== id)
  )
    problems.push(`The address “${post.slug}” is already used. Choose another one.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(Date.parse(day))) problems.push("Choose a date.");
  if (!post.draft && !words) problems.push("Write the post first, or keep it as a draft.");
  if (post.image && (!isAddress(post.image) || post.image.startsWith("#")))
    problems.push("The picture address must start with / or https://.");
  if (post.image && !post.imageText)
    problems.push("Say what the picture shows, for people who can’t see it.");
  if (problems.length) return fail(...problems);
  post.date = dateFor(day, old?.date);

  // A post that visitors could read keeps working at its old address.
  const content = await getContent();
  const [from, to] = [old && postPath(old), postPath(post)];
  const moved = old && from !== to && stateOf(old) === "live";
  const changes = [];
  if (moved || content.redirects.some((item) => item.from === to)) {
    const rest = content.redirects.filter((item) => item.from !== to && item.from !== from);
    const { value: redirects, problems: wrong } = checkSection(
      "redirects",
      [
        ...rest.map((item) => (moved && item.to === from ? { ...item, to } : item)),
        ...(moved ? [{ from, to, permanent: true }] : []),
      ],
      content,
    );
    if (wrong.length) return fail(...wrong);
    changes.push({ key: "redirects", change: () => redirects });
  }
  // The title and description for Google are kept in the post, so they are the same on every screen.
  const own = old && content.pages[from];
  if (own && (from !== to || own.title || own.description)) {
    const { title, description, ...rest } = own;
    if (from !== to) changes.push({ key: `page:${from}`, change: () => undefined });
    changes.push({
      key: `page:${to}`,
      change: () => (Object.keys(rest).some((key) => key !== "changed") ? rest : undefined),
    });
  }

  let problem = "";
  await changeBlog((data) => {
    const at = data.posts.findIndex((item) => item.id === post.id);
    if (old && at < 0) problem = "This post no longer exists.";
    else if (old && data.posts[at].modified !== modified)
      problem = "This post was changed in another tab. Reload the page, then make your change again.";
    else if (data.posts.some((item) => item.slug === post.slug && item.id !== post.id))
      problem = `The address “${post.slug}” is already used. Choose another one.`;
    if (problem) return;
    if (old) data.posts[at] = post;
    else data.posts.push(post);
    return data;
  });
  if (problem) return fail(problem);
  if (changes.length) await changeMany(changes, { note: `Blog post: ${post.title}` });
  revalidatePath("/", "layout");
  return { ok: true, id: post.id, modified: post.modified };
}

export async function deletePost(id) {
  await requireAdmin();
  await changeBlog((data) => {
    if (!data.posts.some((post) => post.id === id)) return;
    // Remembered, so the next import from WordPress doesn't bring it back.
    return { posts: data.posts.filter((post) => post.id !== id), removed: [...(data.removed ?? []), id] };
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function beginImport(address) {
  await requireAdmin();
  const { problem } = await startImport(String(address ?? "").trim());
  return problem ? fail(problem) : { ok: true };
}

/** How far the import is. The website is refreshed once, when it has finished. */
export async function importState() {
  await requireAdmin();
  if (takeFresh()) revalidatePath("/", "layout");
  return importProgress();
}
