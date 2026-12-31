import Link from "next/link";
import { PostFinder, TopicMenu } from "@/components/BlogTools";
import { Heading } from "@/components/Heading";
import { PageSchema } from "@/components/PageSchema";
import { categoriesOf, isAbout, livePosts, minutesOf, perPage, postPath, showDate } from "@/lib/blog";
import { getCopy } from "@/lib/content";
import { fill } from "@/lib/text";

/** `size` is "large" for the newest post, "small-card" beside it, and empty in the grid. */
export async function PostCard({ post, first = false, level = 2, size = "" }) {
  const t = await getCopy("blog");
  const Name = `h${level}`;
  return (
    <article className={`post-card ${size}`.trim()}>
      {post.image && (
        <img src={post.image} alt="" width={1024} height={740} loading={first ? "eager" : "lazy"} />
      )}
      <div>
        {post.categories[0] && <span className="post-tag">{post.categories[0]}</span>}
        <Name className="post-name">
          <Link href={postPath(post)} prefetch={false}>
            {post.title}
          </Link>
        </Name>
        {size !== "small-card" && <p className="about">{post.excerpt}</p>}
        <p className="when">
          {showDate(post.date)}
          {" · "}
          {fill(t.minutesToRead, { count: minutesOf(post.html) })}
        </p>
      </div>
    </article>
  );
}

/** The last block of every blog page: one offer, one button. */
export async function BlogOffer() {
  const t = await getCopy("blog");
  return (
    <section className="band purple">
      <div className="wrap">
        <Heading level={2} at="blog.wantMoreCalls">
          {t.wantMoreCalls}
        </Heading>
        <p className="lead">{t.answerAFewQuestions}</p>
        <p className="mt-s">
          <Link href="/qualify" className="btn">
            {t.checkIfYouQualify}
          </Link>
        </p>
      </div>
    </section>
  );
}

/** How many topics show side by side. The smaller ones are in a menu. */
const mainTopics = 6;

/** One page of the list: every post, or the posts of one category. */
export async function BlogList({ category, page = 1 }) {
  const t = await getCopy("blog");
  const all = await livePosts();
  const categories = categoriesOf(all);
  const topics = [
    { href: "/blog", name: t.allPosts, count: all.length, isHere: !category },
    ...categories.map(({ slug, name, count }) => ({
      href: `/blog/category/${slug}`,
      name,
      count,
      isHere: slug === category?.slug,
    })),
  ];
  const posts = category ? all.filter((post) => isAbout(post, category.slug)) : all;
  const pages = Math.max(1, Math.ceil(posts.length / perPage));
  const start = category ? `/blog/category/${category.slug}` : "/blog";
  const addressOf = (number) => (number === 1 ? start : `/blog/page/${number}`);
  const shown = category ? posts : posts.slice((page - 1) * perPage, page * perPage);
  // The first page opens with the newest post and two beside it.
  const lead = !category && page === 1 && shown.length > 3 ? shown.slice(0, 3) : [];
  const rest = shown.slice(lead.length);
  return (
    <>
      <section className={category ? "purple blog-hero is-topic" : "purple blog-hero"}>
        <div className="wrap">
          <div>
            {category && (
              <p className="small">
                <Link href="/blog">{t.mainHeading}</Link>
              </p>
            )}
            <Heading level={1} at="blog.guidesToGetMoreCalls">
              {category ? category.name : t.guidesToGetMoreCalls}
            </Heading>
            <p className="lead">
              {category ? fill(t.everythingAbout, { category: category.name }) : t.plainAnswers}
            </p>
          </div>
          {!category && all.length > 3 && (
            <PostFinder
              posts={all.map((post) => [postPath(post), post.title, post.categories.join(", ")])}
              label={t.findAPost}
              example={t.whatDoYouWantToKnow}
              none={t.noPostFound}
            />
          )}
        </div>
      </section>
      <section className="band post-list">
        <div className="wrap">
          {categories.length > 1 && (
            <nav className="post-topics" aria-label={t.topics}>
              {topics.slice(0, mainTopics).map(({ href, name, count, isHere }) => (
                <Link key={href} href={href} prefetch={false} aria-current={isHere ? "page" : undefined}>
                  {name} <small>{count}</small>
                </Link>
              ))}
              <TopicMenu topics={topics} shown={mainTopics} label={t.moreTopics} />
            </nav>
          )}
          {lead.length > 0 && (
            <div className="post-lead">
              <PostCard post={lead[0]} first size="large" />
              <div className="post-side">
                {lead.slice(1).map((post) => (
                  <PostCard key={post.id} post={post} first size="small-card" />
                ))}
              </div>
            </div>
          )}
          {lead.length > 0 && rest.length > 0 && (
            <Heading level={2} at="blog.morePosts" style={{ marginBottom: 24 }}>
              {t.morePosts}
            </Heading>
          )}
          {shown.length ? (
            <div className="post-grid">
              {rest.map((post, index) => (
                <PostCard
                  key={post.id}
                  post={post}
                  first={!lead.length && index < 3}
                  level={lead.length ? 3 : 2}
                />
              ))}
            </div>
          ) : (
            <p className="lead">{t.noPostsYet}</p>
          )}
          {!category && pages > 1 && (
            <nav className="post-pages" aria-label={t.pages}>
              {page > 1 && (
                <Link href={addressOf(page - 1)} rel="prev">
                  {t.newerPosts}
                </Link>
              )}
              {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                <Link
                  key={number}
                  href={addressOf(number)}
                  aria-current={number === page ? "page" : undefined}
                >
                  {number}
                </Link>
              ))}
              {page < pages && (
                <Link href={addressOf(page + 1)} rel="next">
                  {t.olderPosts}
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
      <BlogOffer />
      {page === 1 && <PageSchema path={start} />}
    </>
  );
}
