import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
import Link from "next/link";
import { Checks } from "@/components/Checks";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/checklist");

/** Each step: what to do, why it matters, how to do it, how long it takes. */

export default async function ChecklistPage() {
  const t = await getCopy("checklist");
  return (
    <>
      <section className="purple stage">
        <div className="wrap">
          <Heading
            level={1}
            at="checklist.eightFreeWays"
            style={{ maxWidth: "11em", fontSize: "clamp(46px,7vw,104px)" }}
          >
            {t.eightFreeWays} <span>{t.toGetMoreCalls}</span>
          </Heading>
          <p className="promise1">{t.doTheseBeforeYouSpend}</p>
        </div>
      </section>
      <Checks groups={t.groups} />
      <section className="band ice">
        <div className="wrap">
          <Heading level={2} at="checklist.allDone">
            {t.allDone}
          </Heading>
          <p className="lead">{t.youreAheadOfMostLocal}</p>
          <p className="mt-s" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link href="/tools/lsa-check" className="btn solid">
              {t.checkMyBusiness}
            </Link>
            <Link href="/plans" className="btn line">
              {t.explorePlans}
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path="/checklist" />
    </>
  );
}
