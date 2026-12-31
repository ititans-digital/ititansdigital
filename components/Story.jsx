/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import { Explore } from "@/components/Explore";
import { Video } from "@/components/Video";
export const Story = async ({ story, explore = true }) => {
  const t = await getCopy("story");
  const { services } = await getContent();
  return (
    <article className="story">
      <Video story={story} />
      <div className="say">
        <p>
          <strong style={{ fontSize: 20 }}>{`${story.name}, ${story.company}`}</strong>
          <br />
          <span className="small">{story.city}</span>
        </p>
        {story.services.length > 0 && (
          <>
            <Heading level={3} at="story.whatWeDoForThem" style={{ marginTop: 20 }}>
              {t.whatWeDoForThem}
            </Heading>
            <ul className="rows">
              {story.services.map((name) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <br />
                  <span className="small">{services.find((service) => service.name === name)?.what}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="result-line">{story.result}</p>
        {explore && (
          <p className="mt-s">
            <Explore to="/plans" />
          </p>
        )}
      </div>
    </article>
  );
};

/** A sideways row of tall videos. `feed` is the full-height version for ad pages. */
export const Clips = ({ list, feed }) => (
  <div className={feed ? "clips feed" : "clips"} role="region" aria-label="Client videos" tabIndex={0}>
    {list.map((story) => (
      <article key={story.id}>
        <Video story={story} tall />
        <p className="who">
          <strong>{story.company}</strong>
          <span>{story.result}</span>
        </p>
      </article>
    ))}
  </div>
);

/** One full story, then the rest as short clips, for the home page. */
export const HomeStories = async ({ title, at }) => {
  const t = await getCopy("story");
  const { stories } = await getContent();
  if (!stories.length) return null;
  return (
    <section className="band">
      <div className="wrap">
        <Heading level={2} at={at}>
          {title}
        </Heading>
        <p className="lead">{t.watchWhatTheySay}</p>
        <div className="mt">
          <Story story={stories[0]} explore={false} />
        </div>
        <Heading level={3} at="story.andPlentyMore" style={{ fontSize: 30, marginTop: 44 }}>
          {t.andPlentyMore}
        </Heading>
        <Clips list={stories.slice(1)} />
        <p
          className="mt-s"
          style={{ display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center" }}
        >
          <Explore to="/plans" />
          <Link href="/results">
            <strong>{t.seeEveryStory}</strong>
          </Link>
        </p>
      </div>
    </section>
  );
};

/** Three full stories, then the rest as short clips. */
export const AllStories = async ({ title, at, look }) => {
  const t = await getCopy("story");
  const { stories } = await getContent();
  return (
    <section className="band">
      <div className="wrap">
        <Heading level={2} at={at} look={look}>
          {title}
        </Heading>
        <p className="lead">{t.watchTheirStorySeeExactly}</p>
        <div className="mt">
          {stories.slice(0, 3).map((story) => (
            <Story key={story.id} story={story} />
          ))}
        </div>
        <Heading level={3} at="story.andPlentyMore" style={{ fontSize: 30, marginTop: 72 }}>
          {t.andPlentyMore}
        </Heading>
        <Clips list={stories.slice(3)} />
      </div>
    </section>
  );
};
export const OneStory = async ({ title, story, at }) => {
  const t = await getCopy("story");
  const { stories } = await getContent();
  if (!stories.length) return null;
  return (
    <section className="band">
      <div className="wrap">
        <Heading level={2} at={at ?? "story.oneStoryTitle"}>
          {title ?? t.oneStoryTitle}
        </Heading>
        <div className="mt">
          <Story story={story ?? stories[0]} />
        </div>
      </div>
    </section>
  );
};
