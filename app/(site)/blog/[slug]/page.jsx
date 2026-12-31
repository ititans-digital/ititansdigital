import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogOffer, PostCard } from "@/components/BlogList";
import { Contents, CopyLink, ReadingBar } from "@/components/BlogTools";
import { Heading } from "@/components/Heading";
import { PageSchema } from "@/components/PageSchema";
import { livePosts, minutesOf, postPath, relatedTo, showDate, slugOf } from "@/lib/blog";
import { withContents } from "@/lib/blog-html";
import { getCopy } from "@/lib/content";
import { pageMeta } from "@/lib/metadata";
import { fill } from "@/lib/text";

export const generateStaticParams = async () => (await livePosts()).map(({ slug }) => ({ slug }));

async function postOf(params) {
  const { slug } = await params;
  const posts = await livePosts();
  const post = posts.find((item) => item.slug === slug);
  if (post) return post;
  // A few old addresses have special dashes in them.
  let clean = "";
  try {
    clean = slugOf(decodeURIComponent(slug));
  } catch {}
  const same = posts.find((item) => item.slug === clean);
  if (same) permanentRedirect(postPath(same));
  notFound();
}

export async function generateMetadata({ params }) {
  const post = await postOf(params);
  const meta = await pageMeta(postPath(post));
  return {
    ...meta,
    ...(post.author ? { authors: [{ name: post.author }] } : {}),
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      ...(post.categories[0] ? { section: post.categories[0] } : {}),
    },
  };
}

export default async function PostPage({ params }) {
  const t = await getCopy("blog");
  const post = await postOf(params);
  const posts = await livePosts();
  const { html, contents } = withContents(post.html);
  const related = relatedTo(post, posts);
  const at = posts.findIndex((item) => item.id === post.id);
  const beside = [
    [t.previousPost, posts[at + 1]],
    [t.nextPost, posts[at - 1]],
  ].filter(([, item]) => item);
  const face = post.author && (
    <span className="post-face" aria-hidden="true">
      {post.author[0].toUpperCase()}
    </span>
  );
  return (
    <>
      <ReadingBar />
      <article>
        <header className="purple post-top">
          <div className={post.image ? "wrap" : "wrap no-picture"}>
            <div>
              <p className="post-path">
                <Link href="/blog">{t.mainHeading}</Link>
                {post.categories.map((name) => (
                  <span key={name}>
                    {"/ "}
                    <Link href={`/blog/category/${slugOf(name)}`} prefetch={false}>
                      {name}
                    </Link>
                  </span>
                ))}
              </p>
              <h1>{post.title}</h1>
              <div className="post-by">
                {face}
                <p>
                  {post.author && <strong>{fill(t.byAuthor, { name: post.author })}</strong>}
                  <time dateTime={post.date}>{showDate(post.date)}</time>
                  {" · "}
                  {fill(t.minutesToRead, { count: minutesOf(post.html) })}
                </p>
              </div>
            </div>
            {post.image && (
              <img className="post-picture" src={post.image} alt={post.imageText} width={1200} height={867} />
            )}
          </div>
        </header>
        <div className="band">
          <div className="wrap post-body">
            <div>
              {/* Built again from allowed tags only when it was saved: lib/blog-html.js */}
              <div className="post-text" dangerouslySetInnerHTML={{ __html: html }} />
              {post.author && (
                <div className="post-writer">
                  {face}
                  <div>
                    <p>
                      <strong>{fill(t.writtenBy, { name: post.author })}</strong>
                    </p>
                    <p>{t.atCompany}</p>
                  </div>
                </div>
              )}
              {beside.length > 0 && (
                <nav className="post-next" aria-label={t.morePosts}>
                  {beside.map(([name, item]) => (
                    <Link key={item.id} href={postPath(item)} prefetch={false}>
                      <small>{name}</small>
                      {item.title}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
            <aside className="post-aside">
              {contents.length > 2 && <Contents title={t.onThisPage} list={contents} />}
              <div className="post-offer purple">
                <strong>{t.wantMoreCalls}</strong>
                <p>{t.answerAFewQuestions}</p>
                <Link href="/qualify" className="btn">
                  {t.checkIfYouQualify}
                </Link>
              </div>
              <CopyLink text={t.copyLink} done={t.linkCopied} />
            </aside>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="band lilac">
          <div className="wrap">
            <Heading level={2} at="blog.moreToRead">
              {t.moreToRead}
            </Heading>
            <div className="post-grid mt-s">
              {related.map((item) => (
                <PostCard key={item.id} post={item} level={3} />
              ))}
            </div>
          </div>
        </section>
      )}
      <BlogOffer />
      <PageSchema path={postPath(post)} />
    </>
  );
}
