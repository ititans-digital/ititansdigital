import { Heading } from "@/components/Heading";
import { getContent, getCopy, withCount } from "@/lib/content";
import Link from "next/link";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
import { Calendar } from "@/components/Calendar";
import { ContactDetails } from "@/components/ContactDetails";
import { Faq } from "@/components/Faq";
import { EasySteps } from "@/components/EasySteps";
import { Explore } from "@/components/Explore";
import { Hundred } from "@/components/Hundred";
import { Phone } from "@/components/Phone";
import { PlansGrid } from "@/components/PlansGrid";
import { Portfolio } from "@/components/Portfolio";
import { HomeStories } from "@/components/Story";
import { Value } from "@/components/Value";
export const generateMetadata = () => pageMeta("/");
export default async function HomePage() {
  const t = await withCount(await getCopy("home"));
  const { cases } = await getCopy("portfolio");
  const { faqs, industries, settings } = await getContent();
  const shownIndustries = t.industriesShown.flatMap((id) => industries.find((item) => item.id === id) ?? []);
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
              <Link href="/contact" className="btn">
                {t.bookAFreeCall}
              </Link>
            </p>
            <p className="wide-only" style={{ marginTop: 22, maxWidth: "32em" }}>
              <strong>{t.ourPromise}</strong> {t.yourLeadsIn100Days} <a href="#hundred">{t.seeHowItWorks}</a>
            </p>
          </div>
          <Value settings={settings} first="hvac" hero />
        </div>
      </section>
      <section key="hundred" className="band ink" id="hundred">
        <Hundred
          settings={settings}
          title={
            <Heading level={2} at="home.hundredNewCalls">
              {t.hundredNewCalls}
            </Heading>
          }
        />
      </section>
      <section key="promise" className="band ice" id="promise">
        <div className="wrap split mid">
          <div>
            <Heading level={2} at="home.wePromiseYouNewCalls">
              {t.wePromiseYouNewCalls}
            </Heading>
            <p className="lead">{t.weHelpPlumbersHvacCompanies}</p>
            <div className="trades mt-s">
              {shownIndustries.map((industry) => (
                <Link key={industry.id} href={`/${industry.id}`}>
                  {industry.nav}
                </Link>
              ))}
            </div>
            <p className="mt-s">
              <Link href="/industries">
                <strong>{t.seeEveryIndustry}</strong>
              </Link>
            </p>
            <p className="mt-s">
              <strong>{t.adsManaged}</strong>
            </p>
            <p className="mt-s">
              <Explore to="/plans" />
            </p>
            <p className="small" style={{ marginTop: 22, maxWidth: "36em" }}>
              {t.leadsCostMoreInSome} <Link href="/plans#promise">{t.seeTheFullPromise}</Link>
            </p>
          </div>
          <Phone id="lsa" />
        </div>
      </section>
      <section key="results" className="band night" id="results">
        <div className="wrap">
          <Heading level={2} at="home.realClientsRealNumbers">
            {t.realClientsRealNumbers}
          </Heading>
          <p className="lead">{t.pickAClient}</p>
          <Portfolio list={cases.filter((item) => item.onHomePage)} pick />
          <p className="small st-end">{t.clientsPrivate}</p>
          <p
            className="mt-s"
            style={{ display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center" }}
          >
            <Explore to="/plans" />
            <Link href="/results">
              <strong>{t.seeAllClientResults}</strong>
            </Link>
          </p>
        </div>
      </section>
      <HomeStories key="stories" at="home.hearItFromOwnersLike" title={t.hearItFromOwnersLike} />
      <EasySteps key="steps" />
      <PlansGrid
        key="plans"
        title={
          <Heading level={2} at="home.pickAPlanAdSpend">
            {t.pickAPlanAdSpend}
          </Heading>
        }
      >
        <Link href="/find-your-plan">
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
      <section key="book" className="band ice" id="book">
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
