import { ImportForm } from "@/components/admin/BlogForms";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { readBlog } from "@/lib/blog";
import { importProgress } from "@/lib/blog-import";
import { getContent } from "@/lib/content";

export default async function ImportPage() {
  await requireAdmin();
  const [{ posts }, { site }] = await Promise.all([readBlog(), getContent()]);
  const count = posts.filter((post) => post.from).length;
  return (
    <>
      <PageHead title="Bring from WordPress" back={["/admin/blog", "All posts"]}>
        Copies every public post with its pictures, topics, date, writer, and its title and description for
        Google. WordPress itself doesn’t change.
      </PageHead>
      <ImportForm start={new URL(site.url).host} first={importProgress()} />
      <section className="panel">
        <h2>Good to know</h2>
        <ul>
          <li>
            {count ? `${count} posts from WordPress are here now.` : "No posts from WordPress are here yet."}
          </li>
          <li>You can do it again: only new posts are added, and posts you changed here stay as they are.</li>
          <li>Each post keeps its address, such as /blog/my-post, so Google and old links still find it.</li>
          <li>Links to other websites are taken away. Their words stay in the post.</li>
          <li>
            <strong>Do this for the last time just before the new website goes live.</strong> After that, the
            old WordPress is no longer at this address.
          </li>
        </ul>
      </section>
    </>
  );
}
