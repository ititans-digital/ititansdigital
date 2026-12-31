import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import { Faq } from "@/components/Faq";
import { Qualify } from "@/components/Qualify";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/find-your-plan");
export default async function QualifyPage() {
  const t = await getCopy("qualify");
  const { faqs, settings } = await getContent();
  return (
    <>
      <section className="ice" style={{ paddingBlock: "clamp(28px,5vw,72px)", minHeight: 640 }}>
        <div className="wrap">
          <Heading
            level={1}
            at="qualify.seeWhichPlanFits"
            style={{ fontSize: "clamp(30px,4vw,46px)", textAlign: "center", marginBottom: 24 }}
          >
            {t.seeWhichPlanFits}
          </Heading>
          <Qualify settings={settings} />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <Heading level={2} at="qualify.whyWeAsk">
              {t.whyWeAsk}
            </Heading>
            <p className="lead">{t.wedRatherSayNoThan}</p>
          </div>
          <div>
            <Heading level={3} at="qualify.youreLikelyToQualifyIf">
              {t.youreLikelyToQualifyIf}
            </Heading>
            <ul className="rows">
              <li>{t.youCanTakeOnMore}</li>
              <li>{t.someoneAnswersThePhoneDuring}</li>
              <li>{t.youreLicensedAndInsuredWhere}</li>
              <li>{t.youCanPutAtLeast}</li>
            </ul>
          </div>
        </div>
      </section>
      <Faq at="qualify.quickAnswers" title={t.quickAnswers} list={faqs.qualify} />
      <PageSchema path="/find-your-plan" />
    </>
  );
}
