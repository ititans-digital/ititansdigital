import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
import Link from "next/link";
import { AdSpend } from "@/components/AdSpend";
import { ContactDetails } from "@/components/ContactDetails";
import { Explore } from "@/components/Explore";
import { HowItWorks } from "@/components/HowItWorks";
import { Phone } from "@/components/Phone";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/about");
export default async function AboutPage() {
  const t = await getCopy("about");
  return (
    <Arrange page="about">
      <section key="hero" className="purple stage">
        <div className="wrap split mid">
          <div>
            <Heading level={1} at="about.youDoTheBusiness" style={{ fontSize: "clamp(46px,6.6vw,96px)" }}>
              {t.youDoTheBusiness} <span>{t.weDoTheTech}</span>
            </Heading>
            <p className="promise1">{t.wereItitansDigitalAMarketing}</p>
            <p className="mt-s">
              <Explore to="/plans" pale />
            </p>
          </div>
          <Phone id="report" />
        </div>
      </section>
      <section key="grow" className="band">
        <div className="wrap split">
          <Heading level={2} at="about.youGrowWeGrow">
            {t.youGrowWeGrow}
          </Heading>
          <div className="prose" style={{ fontSize: 20 }}>
            <p>{t.youreGreatAtYourWork}</p>
            <p>{t.soWeBuiltOurPlans}</p>
          </div>
        </div>
      </section>
      <section key="words" className="act chosen">
        <div className="wrap">
          <header>
            <Heading level={2} at="about.holdUsToIt">
              {t.holdUsToIt}
            </Heading>
          </header>
          <ol className="vows">
            <li>
              <b>1</b>
              <Heading level={3} at="about.wePutOurNumberIn">
                {t.wePutOurNumberIn}
              </Heading>
              <p>{t.yourNumberComesFromYour}</p>
            </li>
            <li>
              <b>2</b>
              <Heading level={3} at="about.weTellYouWhenIt">
                {t.weTellYouWhenIt}
              </Heading>
              <p>{t.ifYourBudgetIsToo}</p>
            </li>
            <li>
              <b>3</b>
              <Heading level={3} at="about.youOwnEverything">
                {t.youOwnEverything}
              </Heading>
              <p>{t.yourAdAccountGoogleProfile}</p>
            </li>
            <li>
              <b>4</b>
              <Heading level={3} at="about.leadsAreOnlyHalfOf">
                {t.leadsAreOnlyHalfOf}
              </Heading>
              <p>{t.aCallNobodyAnswersIs}</p>
            </li>
            <li>
              <b>5</b>
              <Heading level={3} at="about.youSeeWhatWeSee">
                {t.youSeeWhatWeSee}
              </Heading>
              <p>{t.everyCallIsTrackedEach}</p>
            </li>
            <li>
              <b>6</b>
              <Heading level={3} at="about.plainWords">
                {t.plainWords}
              </Heading>
              <p>{t.noJargonAndNo40}</p>
            </li>
          </ol>
        </div>
      </section>
      <section key="work" className="band">
        <div className="wrap">
          <Heading level={2} at="about.whatWorkingWithUsLooks">
            {t.whatWorkingWithUsLooks}
          </Heading>
          <p className="lead">{t.youllAlwaysKnowWhatsHappening}</p>
          <div className="table2">
            <div>
              <Heading level={3} at="about.beforeYouGoLive">
                {t.beforeYouGoLive}
              </Heading>
              <p>
                <strong>{t.we}</strong> {t.writeYourAgreementCollectYour}
              </p>
              <p>
                <strong>{t.you}</strong> {t.sendYourLicenseInsuranceAnd}
              </p>
            </div>
            <div>
              <Heading level={3} at="about.theDayYourAdsGo">
                {t.theDayYourAdsGo}
              </Heading>
              <p>
                <strong>{t.we}</strong> {t.emailYouThatDay1}
              </p>
              <p>
                <strong>{t.you}</strong> {t.keepYourPhoneOnAnd}
              </p>
            </div>
            <div>
              <Heading level={3} at="about.everyWeek">
                {t.everyWeek}
              </Heading>
              <p>
                <strong>{t.we}</strong> {t.checkYourLeadsCutWasted}
              </p>
              <p>
                <strong>{t.you}</strong> {t.tellUsWhichCallsTurned}
              </p>
            </div>
            <div>
              <Heading level={3} at="about.everyMonth">
                {t.everyMonth}
              </Heading>
              <p>
                <strong>{t.we}</strong> {t.sendOneReportWithLeads}
              </p>
              <p>
                <strong>{t.you}</strong> {t.readItInFiveMinutes}
              </p>
            </div>
            <div>
              <Heading level={3} at="about.day100">
                {t.day100}
              </Heading>
              <p>
                <strong>{t.we}</strong> {t.countYourLeadsAgainstOur}
              </p>
              <p>
                <strong>{t.you}</strong> {t.decideWhatYouWantMore}
              </p>
            </div>
          </div>
        </div>
      </section>
      <AdSpend key="spend" />
      <HowItWorks key="steps" />
      <section key="fit" className="band ice">
        <div className="wrap">
          <Heading level={2} at="about.areWeRightForYou">
            {t.areWeRightForYou}
          </Heading>
          <div className="split mt">
            <div>
              <Heading level={3} at="about.wereAGoodFitIf">
                {t.wereAGoodFitIf}
              </Heading>
              <ul className="rows">
                <li>{t.youCanTakeOnMore}</li>
                <li>{t.someoneAnswersThePhoneDuring}</li>
                <li>{t.youreLicensedAndInsuredWhere}</li>
                <li>{t.youCanPutAtLeast}</li>
              </ul>
            </div>
            <div>
              <Heading level={3} at="about.wereNotAGoodFit">
                {t.wereNotAGoodFit}
              </Heading>
              <ul className="rows">
                <li>{t.youreAlreadyFullyBookedAnd}</li>
                <li>{t.youNeedResultsThisWeek}</li>
                <li>{t.youWantTheCheapestOption}</li>
              </ul>
            </div>
          </div>
          <p className="mt">
            <Link href="/qualify" className="btn">
              {t.checkIfYouQualify}
            </Link>
          </p>
        </div>
      </section>
      <section key="visit" className="band">
        <div className="wrap split">
          <div>
            <Heading level={2} at="about.comeSayHello">
              {t.comeSayHello}
            </Heading>
            <p className="lead">{t.callEmailOrBookA}</p>
            <p className="mt-s">
              <Link href="/contact" className="btn solid">
                {t.bookACall}
              </Link>
            </p>
          </div>
          <div>
            <ContactDetails />
          </div>
        </div>
      </section>
      <PageSchema path="/about" />
    </Arrange>
  );
}
