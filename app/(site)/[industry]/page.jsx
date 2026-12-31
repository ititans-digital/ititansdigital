import { Heading } from "@/components/Heading";
import { fill } from "@/lib/text";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Explore } from "@/components/Explore";
import { Faq } from "@/components/Faq";
import { FreeChecks } from "@/components/FreeChecks";
import { EasySteps } from "@/components/EasySteps";
import { OwnPage } from "@/components/OwnPage";
import { PlansGrid } from "@/components/PlansGrid";
import { Portfolio } from "@/components/Portfolio";
import { PromiseBox } from "@/components/Promise";
import { OneStory } from "@/components/Story";
import { ThreeJobs } from "@/components/ThreeJobs";
import { Value } from "@/components/Value";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
import { midSentence } from "@/lib/pricing";
import { storyFor } from "@/lib/stories";
import { groupWords } from "@/lib/words";
const findIndustry = async (params) => {
  const { industries } = await getContent();
  const { industry: id } = await params;
  return industries.find((industry) => industry.id === id);
};
export const generateStaticParams = async () => {
  const { industries, ownPages } = await getContent();
  return [...industries, ...ownPages.filter((page) => page.show)].map(({ id }) => ({ industry: id }));
};
export async function generateMetadata({ params }) {
  const { industry } = await params;
  return pageMeta(`/${industry}`);
}

/** Things to know before applying to Google: by state, by business, then by group. */
const googleNotes = (t, industry, group) =>
  [
    industry.states.length > 0 &&
      fill(t.statesNote, { business: midSentence(industry.nav), states: industry.states.join(" and ") }),
    industry.extra,
    ...group.notes,
  ].filter(Boolean);

export default async function IndustryPage({ params }) {
  const t = await getCopy("industry");
  const { faqs, industryGroups, ownPages, settings, stories } = await getContent();
  const industry = await findIndustry(params);
  if (!industry) {
    const { industry: address } = await params;
    const page = ownPages.find((item) => item.id === address && item.show);
    if (page) return <OwnPage page={page} />;
    notFound();
  }
  const group = industryGroups.find((item) => item.id === industry.group);
  const cases = (await getCopy("portfolio")).cases.filter((item) => item.industryGroup === industry.group);
  const { many } = groupWords(industry.group);
  const { id, who, nav, jobs } = industry;
  /** Puts this kind of business on the drawn phone screens. */
  const look = {
    q: `${midSentence(nav)} near me`,
    ask: `Who’s good near me for ${midSentence(nav)}?`,
    need: `Hi, I’m looking for help with this: ${(jobs[0] ?? nav).toLowerCase()}.`,
    line: "Here when you need us.",
    does: jobs.slice(0, 3),
    shop: industry.group !== "home",
  };
  return (
    <Arrange page="industry">
      <section key="hero" className="purple stage">
        <div className="wrap split mid" style={{ paddingBlock: "clamp(40px,6vw,80px)" }}>
          <div>
            <Heading level={1} at="industry.mainHeading">
              {industry.h1}
            </Heading>
            <p style={{ fontSize: 21, marginTop: 22, maxWidth: "34em" }}>{industry.intro}</p>
            <p style={{ marginTop: 28 }}>
              <Link href="/contact" className="btn">
                {t.bookAFreeCall}
              </Link>
            </p>
            <p style={{ marginTop: 16 }}>
              <a href="#calculator">{fill(t.orSeeWhatMoreWould, { many })}</a>
            </p>
          </div>
          <div>
            <PromiseBox
              settings={settings}
              trade={id}
              title={
                <Heading level={2} at="industry.ourPromiseTo">
                  {fill(t.ourPromiseTo, { who })}
                </Heading>
              }
            />
          </div>
        </div>
      </section>
      <section key="jobs" className="band">
        <div className="wrap split">
          <div>
            <Heading level={2} at="industry.wantHeading">
              {group.want}
            </Heading>
            <p className="lead">{industry.busy}</p>
          </div>
          <ul className="rows">
            {jobs.map((job) => (
              <li key={job} style={{ fontSize: 23, fontWeight: 700 }}>
                {job}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section key="work" className="band">
        <div className="wrap">
          <Heading level={2} at="industry.whatWedDoFor">
            {fill(t.whatWedDoFor, { who })}
          </Heading>
          <p className="lead">{t.getFoundGetChosenGet}</p>
          <ThreeJobs look={look} plans="#plans" />
          <p className="mt-s">
            <Link href="/services">
              <strong>{t.seeEveryService}</strong>
            </Link>
          </p>
        </div>
      </section>
      <section key="calculator" className="band lilac" id="calculator">
        <div className="wrap split">
          <div>
            <Heading level={2} at="industry.whatWouldMoreBeWorth">
              {fill(t.whatWouldMoreBeWorth, { many })}
            </Heading>
            <p className="lead">{t.seeTheMoneyFirstThen}</p>
          </div>
          <Value settings={settings} trade={id} />
        </div>
      </section>
      {cases.length > 0 && (
        <section key="results" className="band night" id="results">
          <div className="wrap">
            <Heading level={2} at="industry.realClientRealNumbers">
              {t.realClientRealNumbers}
            </Heading>
            <p className="lead">{t.straightFromAccount}</p>
            <Portfolio list={cases} />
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
      )}
      <OneStory key="story" story={storyFor(stories, id)} />
      <section key="google" className="band">
        <div className="wrap split">
          <div>
            <Heading level={2} at="industry.whatGoogleChecksFirst">
              {t.whatGoogleChecksFirst}
            </Heading>
            <p className="lead">{t.weHandleThePaperworkWith}</p>
            <p className="mt-s">
              <Link href="/tools/lsa-check">
                <strong>{t.checkIfYoureReady}</strong>
              </Link>
            </p>
          </div>
          <div>
            <ul className="rows">
              {group.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
            {googleNotes(t, industry, group).map((note) => (
              <p key={note} className="result-line">
                {note}
              </p>
            ))}
          </div>
        </div>
      </section>
      <FreeChecks key="checks" look={look} plans="#plans" />
      <EasySteps key="steps" look={look} />
      <PlansGrid
        key="plans"
        title={
          <Heading level={2} at="industry.plansFor">
            {fill(t.plansFor, { who })}
          </Heading>
        }
        trade={id}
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
      <Faq
        key="faq"
        at="industry.questionsFrom"
        title={fill(t.questionsFrom, { who })}
        list={[...faqs.groups[industry.group], ...faqs.common]}
      />
      <section key="next" className="band purple">
        <div className="wrap">
          <Heading level={2} at="industry.readyToSeeWhichPlan">
            {t.readyToSeeWhichPlan}
          </Heading>
          <p className="lead">{t.itTakesAboutTwoMinutes}</p>
          <p className="mt-s">
            <Link href="/contact" className="btn">
              {t.bookAFreeCall}
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path={`/${id}`} />
    </Arrange>
  );
}
