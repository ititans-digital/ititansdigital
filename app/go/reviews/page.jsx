import { Heading } from "@/components/Heading";
import { pageMeta } from "@/lib/metadata";
import { getContent, getCopy } from "@/lib/content";
import { BookSection } from "@/components/BookSection";
import { Clips } from "@/components/Story";
export const generateMetadata = () => pageMeta("/go/reviews");
export default async function ReviewsAdPage() {
  const t = await getCopy("adReviews");
  const { stories } = await getContent();
  return (
    <>
      <section style={{ paddingBlock: "20px 40px" }}>
        <div className="wrap">
          <Heading level={1} at="adReviews.dontTakeOurWordFor" style={{ fontSize: "clamp(30px,4.6vw,52px)" }}>
            {t.dontTakeOurWordFor}
          </Heading>
          <p className="lead" style={{ marginBottom: 24 }}>
            {t.realOwnersInTheirOwn}
          </p>
          <Clips list={stories} feed />
        </div>
      </section>
      <div className="stick">
        <a className="btn" href="#book">
          {t.bookACall}
        </a>
      </div>
      <BookSection at="adReviews.wantCallsLikeTheirs" title={t.wantCallsLikeTheirs} />
    </>
  );
}
