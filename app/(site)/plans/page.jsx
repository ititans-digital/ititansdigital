import { Heading } from "@/components/Heading";
import { getContent, getCopy, withCount } from "@/lib/content";
import Link from "next/link";
import { Compare } from "@/components/Compare";
import { Faq } from "@/components/Faq";
import { EasySteps } from "@/components/EasySteps";
import { PlansGrid } from "@/components/PlansGrid";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
import { currentFee, money } from "@/lib/pricing";
export const generateMetadata = () => pageMeta("/plans");
export default async function PlansPage() {
  const t = await getCopy("plans");
  const { faqs, settings } = await getContent();
  const comparePlans = settings.plans.map((plan) => ({
    id: plan.id,
    name: plan.name,
    price: `${money(currentFee(settings, plan))}/mo`,
  }));
  return (
    <Arrange page="plans">
      <PlansGrid
        key="plans"
        title={
          <Heading level={1} at="plans.fourPlansOnePromise">
            {t.fourPlansOnePromise}
          </Heading>
        }
      >
        <Link href="/find-your-plan">
          <strong>{t.notSureSeeWhichPlan}</strong>
        </Link>
        {" \u00a0 "}
        <a href="#compare">
          <strong>{t.compareEveryFeature}</strong>
        </a>
      </PlansGrid>
      <section key="compare" className="band" id="compare">
        <div className="wrap">
          <Heading level={2} at="plans.everythingInEachPlan">
            {t.everythingInEachPlan}
          </Heading>
          <p className="lead">{t.firstYouGetFoundThen}</p>
          <Compare plans={comparePlans} />
          <div className="addon">
            <div>
              <p>{t.addOnForAnyPlan}</p>
              <Heading level={3} at="plans.aiConcierge">
                {t.aiConcierge}
              </Heading>
              <p>
                <strong>{t.from99AMonth}</strong>
                {t.customQuote}
              </p>
            </div>
            <div>
              <p>{t.weBuildACustomAdmin}</p>
              <ul>
                <li>{t.everyCallTextAndEmail}</li>
                <li>{t.automaticCustomerFollowUps}</li>
                <li>{t.quotesAndInvoicing}</li>
                <li>{t.alertsForEveryTaskDue}</li>
              </ul>
            </div>
          </div>
          <Heading level={3} at="plans.theFinePrintInPlain" style={{ marginTop: 48, fontSize: 26 }}>
            {t.theFinePrintInPlain}
          </Heading>
          <ul className="terms">
            <li>{t.theOfferCoversYourFirst}</li>
            <li>{t.noSetupFeeEveryPlan}</li>
            <li>{t.theFirstMonthIsNon}</li>
            <li>{t.youPayAdSpendDirectly}</li>
            <li>{t.yourLeadPromiseComesFrom}</li>
            <li>{await withCount(t.ifWeDontHaveA)}</li>
          </ul>
        </div>
      </section>
      <section key="promise" className="band ice" id="promise">
        <div className="wrap">
          <Heading level={2} at="plans.ourLeadPromiseInFull">
            {t.ourLeadPromiseInFull}
          </Heading>
          <p className="lead">{t.theSameWordsAreIn}</p>
          <dl className="grid mt" style={{ "--min": "300px", gap: "28px 40px" }}>
            {(await withCount(t.promiseTerms)).map(([title, text]) => (
              <div key={title}>
                <dt>
                  <Heading level={3} at="plans.promisePoints">
                    {title}
                  </Heading>
                </dt>
                <dd style={{ marginTop: 6 }}>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt">
            <Link href="/contact" className="btn">
              {t.bookAFreeCall}
            </Link>
          </p>
        </div>
      </section>
      <EasySteps key="steps" explore={false} />
      <Faq key="faq" at="plans.questionsOwnersAskUs" title={t.questionsOwnersAskUs} list={faqs.owner} />
      <PageSchema path="/plans" />
    </Arrange>
  );
}
