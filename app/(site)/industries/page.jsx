import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { Find } from "@/components/Find";
import { ThreeJobs } from "@/components/ThreeJobs";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/industries");

/** What the search box looks through: address, name, and the words that match it. */
const searchList = (industries) =>
  industries.map(({ id, nav, who, h1, jobs }) => [id, nav, [nav, who, h1, ...jobs].join(" ").toLowerCase()]);
export default async function IndustriesPage() {
  const t = await getCopy("industries");
  const { industries, industryGroups } = await getContent();
  return (
    <Arrange page="industries">
      <section key="hero" className="purple stage">
        <div className="wrap">
          <Heading level={1} at="industries.findYour" style={{ fontSize: "clamp(46px,7vw,104px)" }}>
            {t.findYour} <span>{t.kindOfBusiness}</span>
          </Heading>
          <p className="promise1">{t.googlesLocalAdsAreOpen}</p>
          <Find list={searchList(industries)} />
        </div>
      </section>
      <div key="list" className="wrap" style={{ paddingBlock: "clamp(40px,6vw,80px)" }}>
        {industryGroups.map((group) => (
          <section key={group.id} id={group.id} className="group">
            <div>
              <Heading level={2} at="industries.groupNames">
                {group.name}
              </Heading>
              <p className="small">{group.line}</p>
            </div>
            <div className="trades">
              {industries
                .filter((industry) => industry.group === group.id)
                .map((industry) => (
                  <Link key={industry.id} href={`/${industry.id}`}>
                    {industry.nav}
                  </Link>
                ))}
            </div>
          </section>
        ))}
        <p className="small" style={{ marginTop: 40 }}>
          {t.fromGooglesOwnListDecember}
        </p>
      </div>
      <section key="jobs" className="act booked">
        <div className="wrap">
          <header>
            <Heading level={2} at="industries.sameThreeJobs">
              {t.sameThreeJobs}
            </Heading>
            <p>{t.whateverYouDoThisIs}</p>
          </header>
          <ThreeJobs everything />
        </div>
      </section>
      <section key="other" className="band ice">
        <div className="wrap">
          <Heading level={2} at="industries.dontSeeYours">
            {t.dontSeeYours}
          </Heading>
          <p className="lead">{t.weCanStillHelpWith}</p>
          <p className="mt-s">
            <Link href="/contact" className="btn">
              {t.bookACall}
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path="/industries" />
    </Arrange>
  );
}
