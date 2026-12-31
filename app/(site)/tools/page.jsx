import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { FreeChecks } from "@/components/FreeChecks";
import { Value } from "@/components/Value";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/tools");
export default async function ToolsPage() {
  const t = await getCopy("tools");
  const { settings } = await getContent();
  return (
    <Arrange page="tools">
      <section key="hero" className="purple">
        <div className="wrap split mid" style={{ paddingBlock: "clamp(36px,5vw,72px)" }}>
          <div>
            <Heading level={1} at="tools.freeAnswersBeforeYouSpend">
              {t.freeAnswersBeforeYouSpend}
            </Heading>
            <p className="lead">{t.startWithTheCalculatorThen}</p>
          </div>
          <Value settings={settings} first="hvac" hero />
        </div>
      </section>
      <FreeChecks
        key="checks"
        at="tools.threeQuickChecks"
        title={t.threeQuickChecks}
        lead={t.eachTakesAboutAMinute}
      />
      <section key="which" className="band">
        <div className="wrap">
          <Heading level={2} at="tools.whichOneShouldYouStart">
            {t.whichOneShouldYouStart}
          </Heading>
          <div className="why">
            <div>
              <Heading level={3} at="tools.thePhoneDoesntRingEnough">
                {t.thePhoneDoesntRingEnough}
              </Heading>
              <p>{t.checkIfYouCanRun}</p>
              <p>
                <Link href="/tools/lsa-check">
                  <strong>{t.checkMyBusiness}</strong>
                </Link>
              </p>
            </div>
            <div>
              <Heading level={3} at="tools.thePhoneRingsButJobs">
                {t.thePhoneRingsButJobs}
              </Heading>
              <p>{t.findOutWhatMissedCalls}</p>
              <p>
                <Link href="/tools/missed-calls">
                  <strong>{t.workOutMyNumber}</strong>
                </Link>
              </p>
            </div>
            <div>
              <Heading level={3} at="tools.peopleLookButDontCall">
                {t.peopleLookButDontCall}
              </Heading>
              <p>{t.scoreYourWebsiteWeCheck}</p>
              <p>
                <Link href="/tools/scorecard">
                  <strong>{t.scoreMyWebsite}</strong>
                </Link>
              </p>
            </div>
          </div>
          <p className="mt">
            {t.notReadyToSpendYet}{" "}
            <Link href="/checklist">
              <strong>{t.eightFreeWaysToGet}</strong>
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path="/tools" />
    </Arrange>
  );
}
