import Link from "next/link";
import { Icon } from "@/components/admin/Icon";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { categoriesOf, postPath, readBlog, showDate, slugOf, stateOf } from "@/lib/blog";

const states = [
  ["", "All"],
  ["live", "On the website"],
  ["planned", "Planned"],
  ["draft", "Drafts"],
];
const looks = { live: "won", planned: "new", draft: "contacted" };
const names = { live: "On the website", planned: "Planned", draft: "Draft" };

export default async function PostsPage({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const query = String(params.q ?? "")
    .trim()
    .toLowerCase();
  const state = String(params.state ?? "");
  const topic = String(params.topic ?? "");
  const { posts } = await readBlog();
  const list = posts
    .filter(
      (post) =>
        (!state || stateOf(post) === state) &&
        (!topic || post.categories.some((name) => slugOf(name) === topic)) &&
        (!query || `${post.title} ${post.slug} ${post.author}`.toLowerCase().includes(query)),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHead
        title="Blog"
        actions={
          <>
            <Link className="button" href="/admin/blog/import" prefetch={false}>
              Bring from WordPress
            </Link>
            <Link className="button main" href="/admin/blog/edit" prefetch={false}>
              <Icon name="plus" size={16} /> Write a post
            </Link>
          </>
        }
      >
        Every post of your blog. Open one to change it.
      </PageHead>
      {posts.length ? (
        <>
          <nav className="pills" aria-label="Status">
            {states.map(([key, name]) => (
              <Link
                key={key}
                href={`/admin/blog?${new URLSearchParams({ q: query, topic, state: key })}`}
                prefetch={false}
                aria-current={key === state ? "true" : undefined}
              >
                {name} <small>{posts.filter((post) => !key || stateOf(post) === key).length}</small>
              </Link>
            ))}
          </nav>
          <form className="filters">
            <input
              type="search"
              name="q"
              defaultValue={params.q ?? ""}
              placeholder="Title, address or writer"
              aria-label="Search posts"
            />
            <select name="topic" defaultValue={topic} aria-label="Topic">
              <option value="">Every topic</option>
              {categoriesOf(posts).map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} ({item.count})
                </option>
              ))}
            </select>
            <input type="hidden" name="state" value={state} />
            <button>Show</button>
          </form>
          {list.length ? (
            <div className="scroll">
              <table className="rows posts">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="unseen">Picture</span>
                    </th>
                    <th scope="col">Post</th>
                    <th scope="col">Status</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((post) => (
                    <tr key={post.id}>
                      <td>{post.image && <img src={post.image} alt="" loading="lazy" />}</td>
                      <td className="wide-cell">
                        <Link prefetch={false} className="whole" href={`/admin/blog/edit?post=${post.id}`}>
                          {post.title}
                        </Link>
                        <small>{post.categories.join(", ") || postPath(post)}</small>
                      </td>
                      <td>
                        <span className={`tag ${looks[stateOf(post)]}`}>{names[stateOf(post)]}</span>
                      </td>
                      <td className="day">{showDate(post.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No post fits. Try other words.</p>
          )}
        </>
      ) : (
        <Empty icon="rows" title="No posts yet">
          Write your first post, or copy your old posts from WordPress with the button above.
        </Empty>
      )}
    </>
  );
}
