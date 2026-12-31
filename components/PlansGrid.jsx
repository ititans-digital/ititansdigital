/** @jsxImportSource @/lib/wording */
import { Heading } from "@/components/Heading";
import { fill } from "@/lib/text";
import { getContent, getCopy } from "@/lib/content";
import { GetPlan, Goal, PromisePick } from "@/components/Promise";
import { activeOffer, currentFee, longDate, money } from "@/lib/pricing";

const recommended = "core";
async function PlanCard({ plan, previous, offer }) {
  const t = await getCopy("planCards");
  const { settings } = await getContent();
  const fee = currentFee(settings, plan);
  const picked = plan.id === recommended;
  return (
    <div id={`plan-${plan.id}`} className={picked ? "card plan pick" : "card plan"}>
      <div>
        <Heading level={3} at="planCards.planNames">
          {plan.name}
          {picked && <span className="pill">{t.recommended}</span>}
        </Heading>
        <p className="tag">{plan.tagline}</p>
      </div>
      <div>
        {fee < plan.fee && <p className="was">{money(plan.fee)}</p>}
        <p>
          <span className="price">{money(fee)}</span>/mo
        </p>
        {fee < plan.fee && (
          <p className="then">{fill(t.firstMonthsThen, { months: offer.months, amount: money(plan.fee) })}</p>
        )}
      </div>
      <p className="who">{plan.fit}</p>
      <Goal plan={plan} share={settings.promiseShare} base={settings.baseMinimum} />
      <p className="small">{fill(t.adSpendFromAMonth, { amount: money(plan.minSpend) })}</p>
      <ul>
        {previous && <li className="plus">{fill(t.everythingInPlus, { previous: previous.name })}</li>}
        {t.highlights[plan.id].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <GetPlan id={plan.id} main={picked}>
        {fill(t.get, { plan: plan.name })}
      </GetPlan>
    </div>
  );
}

/** Offer, goal slider and the four plan cards. `children` is the row of links under them. */
export async function PlansGrid({ title, trade, children }) {
  const t = await getCopy("planCards");
  const { settings } = await getContent();
  const offer = activeOffer(settings);
  return (
    <section className="band lilac" id="plans">
      <div className="wrap">
        {title}
        <p className="lead">{t.pickByTeamSizeAnd}</p>
        {offer && (
          <div className="deal">
            <p className="round">
              <b>{offer.percent}%</b>off
            </p>
            <div>
              <Heading level={3} at="planCards.offerName">
                {offer.name}
              </Heading>
              <p>
                {fill(t.forYourFirstMonthsSign, {
                  months: offer.months,
                  date: longDate(offer.end),
                  terms: offer.terms,
                })}
              </p>
            </div>
          </div>
        )}
        <PromisePick settings={settings} trade={trade} />
        <div className="grid mt" style={{ "--min": "250px" }}>
          {settings.plans.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} previous={settings.plans[index - 1]} offer={offer} />
          ))}
        </div>
        <p className="mt-s">{children}</p>
      </div>
    </section>
  );
}
