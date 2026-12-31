import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
import { AdSpend } from "@/components/AdSpend";
import { Calendar } from "@/components/Calendar";
import { ContactDetails } from "@/components/ContactDetails";
import { Faq } from "@/components/Faq";
import { FreeChecks } from "@/components/FreeChecks";
import { HowItWorks } from "@/components/HowItWorks";
import { PlansGrid } from "@/components/PlansGrid";
import { Platforms } from "@/components/Platforms";
import { PromiseBox } from "@/components/Promise";
import { AllStories } from "@/components/Story";
import { ThreeJobs } from "@/components/ThreeJobs";
import { Value } from "@/components/Value";
export const generateMetadata = () => pageMeta("/");
export default async function HomePage() {
  const t = await getCopy("home");
  const { faqs, industries, industryGroups, settings } = await getContent();
  return (
    <Arrange page="home">
      <section key="hero" className="purple" id="calculator">
        <div className="wrap split mid" style={{ paddingBlock: "clamp(32px,5vw,72px)" }}>
          <div>
            <Heading level={1} at="home.howManyMoreJobsCan">
              {t.howManyMoreJobsCan}
            </Heading>
            <p style={{ fontSize: 21, marginTop: 18, maxWidth: "30em" }}>{t.moveTheSliderToSee}</p>
            <p className="wide-only" style={{ marginTop: 28 }}>
              <Link href="/qualify" className="btn">
                {t.checkIfYouQualify}
              </Link>
            </p>
            <p className="wide-only" style={{ marginTop: 22, maxWidth: "32em" }}>
              <strong>{t.ourPromise}</strong> {t.yourLeadsIn100Days} <a href="#promise">{t.seeHowItWorks}</a>
            </p>
          </div>
          <Value settings={settings} first="hvac" hero />
        </div>
      </section>
      <section key="promise" className="band" id="promise">
        <div className="wrap split mid">
          <div>
            <Heading level={2} at="home.wePromiseYouLeadsIf">
              {t.wePromiseYouLeadsIf}
            </Heading>
            <p className="lead">{t.weHelpPlumbersHvacCompanies}</p>
            <p className="mt-s">
              <Link href="/qualify" className="btn">
                {t.checkIfYouQualify}
              </Link>
            </p>
            <p className="small" style={{ marginTop: 22, maxWidth: "36em" }}>
              {t.leadsCostMoreInSome} <Link href="/plans#promise">{t.seeTheFullPromise}</Link>
            </p>
          </div>
          <div>
            <PromiseBox settings={settings} />
          </div>
        </div>
      </section>
      <section key="owners" className="ink stage">
        <div className="wrap">
          <Platforms>
            <Heading
              level={2}
              at="home.everywhereYourCustomersLook"
              style={{ fontSize: "clamp(40px,4.6vw,66px)", lineHeight: 1 }}
            >
              {t.everywhereYourCustomersLook}
            </Heading>
            <p className="promise1">{t.googleMapsSocialMediaAi}</p>
          </Platforms>
        </div>
      </section>
      <AllStories key="stories" at="home.hearItFromOwnersLike" title={t.hearItFromOwnersLike} />
      <FreeChecks key="checks" />
      <HowItWorks key="steps" />
      <AdSpend key="spend" />
      <section key="services" className="band">
        <div className="wrap">
          <Heading level={2} at="home.everythingThatKeepsThePhone">
            {t.everythingThatKeepsThePhone}
          </Heading>
          <p className="lead">
            <strong>{t.wePromiseYouLeadsIf}</strong> <Link href="/plans#promise">{t.seeTheTerms}</Link>
          </p>
          <ThreeJobs />
          <p className="mt-s">
            <Link href="/services">
              <strong>{t.seeEveryServiceAndWhat}</strong>
            </Link>
          </p>
        </div>
      </section>
      <PlansGrid
        key="plans"
        title={
          <Heading level={2} at="home.pickAPlanAdSpend">
            {t.pickAPlanAdSpend}
          </Heading>
        }
      >
        <Link href="/qualify">
          <strong>{t.notSureSeeWhichPlan}</strong>
        </Link>
        {" \u00a0 "}
        <Link href="/plans#compare">
          <strong>{t.compareEveryFeature}</strong>
        </Link>
        {" \u00a0 "}
        <Link href="/plans#promise">
          <strong>{t.readTheFullPromise}</strong>
        </Link>
      </PlansGrid>
      <Faq key="faq" at="home.questionsOwnersAskUs" title={t.questionsOwnersAskUs} list={faqs.owner} />
      <section key="industries" className="band ice">
        <div className="wrap">
          <Heading level={2} at="home.madeForYourKindOf">
            {t.madeForYourKindOf}
          </Heading>
          <div className="trades mt-s">
            {industries.slice(0, 9).map((industry) => (
              <Link key={industry.id} href={`/${industry.id}`}>
                {industry.nav}
              </Link>
            ))}
          </div>
          <Heading level={3} at="home.weAlsoHelp" style={{ marginTop: 36 }}>
            {t.weAlsoHelp}
          </Heading>
          <div className="trades" style={{ marginTop: 14 }}>
            {industryGroups.slice(1, -1).map((group) => (
              <Link key={group.id} href={`/industries#${group.id}`}>
                {group.name}
              </Link>
            ))}
          </div>
          <p className="mt-s">
            <Link href="/industries">
              <strong>{t.seeEveryIndustry}</strong>
            </Link>
          </p>
        </div>
      </section>
      <section key="book" className="band" id="book">
        <div className="wrap split">
          <div>
            <Heading level={2} at="home.stillConfusedBookACall">
              {t.stillConfusedBookACall}
            </Heading>
            <p className="lead">{t.n30MinutesPlainAnswersNo}</p>
            <div className="mt">
              <ContactDetails />
            </div>
          </div>
          <div className="card outline" style={{ flexGrow: 1.3 }}>
            <Calendar />
          </div>
        </div>
      </section>
      <PageSchema path="/" />
    </Arrange>
  );
}
