import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/BlogForms";
import { PageHead, PageTabs } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { categoriesOf, postPath, readBlog, stateOf } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { tabsFor } from "@/lib/page-tabs";

const dayOf = (date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date(date));

export default async function EditPostPage({ searchParams }) {
  await requireAdmin();
  const { post: id, saved } = await searchParams;
  const [{ posts }, { pages, site }] = await Promise.all([readBlog(), getContent()]);
  const post = id ? posts.find((item) => item.id === id) : null;
  if (id && !post) notFound();
  const own = (post && pages[postPath(post)]) ?? {};
  const state = post ? stateOf(post) : "new";
  const text = (key) => post?.[key] ?? "";
  return (
    <>
      <PageHead title={post ? post.title : "Write a post"} back={["/admin/blog", "All posts"]}>
        {state === "planned" && "Planned: it appears by itself on its date, within the hour."}
        {state === "draft" && "Draft: visitors can’t see it yet."}
        {state === "new" && "It stays a draft until you choose “On the website”."}
      </PageHead>
      {state === "live" && (
        <PageTabs at="text" {...tabsFor(`/admin/blog/edit?post=${post.id}`, postPath(post))} />
      )}
      <PostEditor
        key={post?.id ?? "new"}
        post={{
          id: text("id"),
          modified: text("modified"),
          title: text("title"),
          slug: text("slug"),
          html: text("html"),
          image: text("image"),
          imageText: text("imageText"),
          excerpt: text("excerpt"),
          seoTitle: own.title ?? text("seoTitle"),
          description: own.description ?? text("description"),
          author: text("author"),
          categories: post?.categories ?? [],
          draft: post?.draft ?? true,
          day: dayOf(post?.date ?? Date.now()),
        }}
        topics={categoriesOf(posts).map((item) => item.name)}
        siteUrl={site.url.replace(/\/$/, "")}
        state={state}
        justSaved={saved && post && (post.draft ? "Saved as a draft." : "Saved. The website is up to date.")}
      />
    </>
  );
}
