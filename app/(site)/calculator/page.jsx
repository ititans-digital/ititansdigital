import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { OneStory } from "@/components/Story";
import { Value } from "@/components/Value";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/calculator");
export default async function CalculatorPage() {
  const t = await getCopy("calculator");
  const { faqs, settings } = await getContent();
  return (
    <Arrange page="calculator">
      <section key="hero" className="purple">
        <div className="wrap split mid" style={{ paddingBlock: "clamp(36px,5vw,72px)" }}>
          <div>
            <Heading level={1} at="calculator.howMuchMoreCouldYou">
              {t.howMuchMoreCouldYou}
            </Heading>
            <p className="lead">{t.moveTheSliderSeeWhat}</p>
            <p className="small mt-s">{t.freeTakesUnderAMinute}</p>
          </div>
          <Value settings={settings} first="hvac" />
        </div>
      </section>
      <section key="method" className="band">
        <div className="wrap">
          <Heading level={2} at="calculator.howWeWorkItOut">
            {t.howWeWorkItOut}
          </Heading>
          <div className="why">
            <div>
              <Heading level={3} at="calculator.yourJobs">
                {t.yourJobs}
              </Heading>
              <p>{t.weMultiplyTheExtraJobs}</p>
            </div>
            <div>
              <Heading level={3} at="calculator.theLeads">
                {t.theLeads}
              </Heading>
              <p>{t.notEveryCallerHiresYou}</p>
            </div>
            <div>
              <Heading level={3} at="calculator.theCost">
                {t.theCost}
              </Heading>
              <p>{t.weMultiplyThoseLeadsBy}</p>
            </div>
          </div>
          <div className="worked">
            <Heading level={3} at="calculator.oneExampleWorkedOut">
              {t.oneExampleWorkedOut}
            </Heading>
            <p>{t.anHvacCompanyThatCan}</p>
            <ol>
              <li>
                <b>{t.n6Jobs2450}</b>
                <span>{t.about14700MoreRevenue}</span>
              </li>
              <li>
                <b>{t.n6Jobs23In100}</b>
                <span>{t.about27LeadsNeeded}</span>
              </li>
              <li>
                <b>{t.n27Leads51}</b>
                <span>{t.about1400InAds}</span>
              </li>
              <li>
                <b>{t.n1400597Fee}</b>
                <span>{t.about2000InTotal}</span>
              </li>
            </ol>
            <div className="scale">
              <p>{t.in}</p>
              <i style={{ width: "13.605442176870747%" }} />
              <b>$2,000</b>
              <p>{t.back}</p>
              <i className="back1" />
              <b>$14,700</b>
            </div>
            <p className="small">{t.anEstimateFromAveragesNot}</p>
          </div>
        </div>
      </section>
      <section key="better" className="band lilac">
        <div className="wrap split">
          <div>
            <Heading level={2} at="calculator.wantABetterNumber">
              {t.wantABetterNumber}
            </Heading>
            <p className="lead">{t.threeThingsChangeYourResult}</p>
          </div>
          <ul className="rows">
            <li>
              <strong>{t.winMoreOfTheCalls}</strong>
              <br />
              {t.answerFastAndCallBack}
            </li>
            <li>
              <strong>{t.goAfterBiggerJobs}</strong>
              <br />
              {t.theSameLeadCanBe}
            </li>
            <li>
              <strong>{t.useYourOwnNumbers}</strong>
              <br />
              {t.openMakeItMoreAccurate}
            </li>
          </ul>
        </div>
      </section>
      <OneStory key="story" />
      <Faq
        key="faq"
        at="calculator.questionsAboutYourNumber"
        title={t.questionsAboutYourNumber}
        list={faqs.calculator}
      />
      <section key="next" className="band ice">
        <div className="wrap">
          <Heading level={2} at="calculator.likeWhatYouSee">
            {t.likeWhatYouSee}
          </Heading>
          <p className="mt-s" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link href="/plans" className="btn solid">
              {t.explorePlans}
            </Link>
            <Link href="/contact" className="btn line">
              {t.bookACall}
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path="/calculator" />
    </Arrange>
  );
}
