import { Heading } from "@/components/Heading";
import { pageMeta } from "@/lib/metadata";
import { getContent, getCopy } from "@/lib/content";
import { BookSection } from "@/components/BookSection";
import { Video } from "@/components/Video";
export const generateMetadata = () => pageMeta("/go/case-studies");
const CaseStudy = async ({ story }) => {
  const t = await getCopy("adCaseStudies");
  return (
    <section className="band case">
      <div className="wrap split">
        <Video story={story} />
        <div>
          <Heading level={2} at="adCaseStudies.companyNames" style={{ fontSize: "clamp(28px,3.4vw,40px)" }}>
            {story.company}
          </Heading>
          <p className="small">{`${story.name}, ${story.city}`}</p>
          {story.before && (
            <>
              <Heading level={3} at="adCaseStudies.before">
                {t.before}
              </Heading>
              <p>{story.before}</p>
            </>
          )}
          {story.services.length > 0 && (
            <>
              <Heading level={3} at="adCaseStudies.whatWeDid">
                {t.whatWeDid}
              </Heading>
              <p>{story.services.join(", ")}</p>
            </>
          )}
          <Heading level={3} at="adCaseStudies.after">
            {t.after}
          </Heading>
          <p className="result-line" style={{ marginTop: 6 }}>
            {story.result}
          </p>
        </div>
      </div>
    </section>
  );
};
export default async function CaseStudiesAdPage() {
  const t = await getCopy("adCaseStudies");
  const { stories } = await getContent();
  return (
    <>
      <section className="purple">
        <div className="wrap" style={{ paddingBlock: "clamp(32px,5vw,64px)" }}>
          <Heading level={1} at="adCaseStudies.whatChangedAndHow">
            {t.whatChangedAndHow}
          </Heading>
          <p className="lead">{t.whereTheyStartedWhatWe}</p>
          <p className="mt-s">
            <a className="btn" href="#book">
              {t.bookACall}
            </a>
          </p>
        </div>
      </section>
      {stories.slice(0, 3).map((story) => (
        <CaseStudy key={story.id} story={story} />
      ))}
      <BookSection at="adCaseStudies.wantToBeNext" title={t.wantToBeNext} />
    </>
  );
}
