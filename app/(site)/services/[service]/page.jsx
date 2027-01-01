import { Heading } from "@/components/Heading";
import { fill } from "@/lib/text";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Explore } from "@/components/Explore";
import { Faq } from "@/components/Faq";
import { Phone } from "@/components/Phone";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { exampleNote, Words } from "@/components/service/Band";
import { servicePages } from "@/components/service/pages";
import { sceneOf } from "@/components/service/scenes";
import { copy } from "@/lib/copy";
import { pageMeta } from "@/lib/metadata";
import { activeOffer, currentFee, money } from "@/lib/pricing";
import { inSentence, servicesIn } from "@/lib/services";
import "../scenes.css";
import "./service.css";

/** Backgrounds of the main heading, for services without one of their own. */
const stages = { found: "ink", chosen: "purple", booked: "night", tracking: "ink" };
/** Keeps a word like “follow-ups” on one line. */
const whole = (name) =>
  name.split(/(\S+-\S+)/).map((part, at) => (at % 2 ? <em key={at} className="sv-keep">{part}</em> : part));
const findService = async (params) => {
  const { services } = await getContent();
  const { service: id } = await params;
  return services.find((service) => service.id === id);
};
export const generateStaticParams = async () => {
  const { services } = await getContent();
  return services.map(({ id }) => ({ service: id }));
};
export async function generateMetadata({ params }) {
  const { service } = await params;
  return pageMeta(`/services/${service}`);
}
function priceLine(t, settings, plan) {
  const offer = activeOffer(settings);
  const fee = currentFee(settings, plan);
  return fee < plan.fee
    ? fill(t.offerPrice, {
        plan: plan.name,
        price: money(fee),
        months: offer.months,
        regular: money(plan.fee),
      })
    : fill(t.fullPrice, { plan: plan.name, regular: money(plan.fee) });
}
export default async function ServicePage({ params }) {
  const t = await getCopy("service");
  const { includedIn, serviceGroups, services, settings } = await getContent();
  const service = await findService(params);
  if (!service) notFound();
  const group = serviceGroups.find((item) => item.id === service.group);
  const plan = settings.plans.find((item) => item.id === service.plan);
  // A service that was added in the dashboard has no drawings of its own.
  const own = Object.hasOwn(servicePages, service.id) ? servicePages[service.id] : {};
  const { more = [], steps = "row", needs = "split", side = "", says = {}, pairs } = own;
  const [One, Two, Three, Four] = more;
  const Scene = sceneOf(service.id);
  const tone = own.tone ?? stages[group.id] ?? "ink";
  const isPale = tone === "accent" || tone === "tint";
  /** The heading of this service. When the shared one was changed in the dashboard, that one wins. */
  const said = (part, name) =>
    says[part] && t[name] === copy.service[name] ? <Words>{says[part]}</Words> : t[name];
  const others = servicesIn(services, service.group).filter((item) => item.id !== service.id);
  const related = pairs
    ? pairs.flatMap(([id, why]) => services.filter((item) => item.id === id).map((item) => ({ ...item, why })))
    : others.slice(0, 3);
  return (
    <div className={`sv ${group.id}`}>
      <Arrange page="service">
        <section key="hero" className={`${tone} stage one ${Scene ? `sv-top ${side}` : ""}`}>
          <div className={`wrap ${Scene ? "" : "split mid"}`}>
            <div>
              <p>
                <Link href={`/services#${group.id}`}>{group.name}</Link>
              </p>
              <Heading level={1} at="service.mainHeading">
                {whole(service.name)}
              </Heading>
              <p className="promise1">{service.gain}</p>
              <p style={{ marginTop: 14, fontSize: 20, maxWidth: "32em" }}>{service.what}</p>
              <p
                className="mt-s"
                style={{ display: "flex", flexWrap: "wrap", gap: "14px 18px", alignItems: "center" }}
              >
                {plan ? (
                  <>
                    <Link href={`/buy/${plan.id}`} className={isPale ? "btn solid" : "btn"}>
                      {fill(t.getItIn, { plan: plan.name })}
                    </Link>
                    <Explore plan={plan.id} pale />
                    <Link href="/contact">{t.bookACall}</Link>
                  </>
                ) : (
                  <>
                    <Link href="/contact" className={isPale ? "btn solid" : "btn"}>
                      {t.getAQuote}
                    </Link>
                    <Explore pale />
                  </>
                )}
              </p>
            </div>
            {Scene ? (
              <div className="sv-pic">
                <Scene />
                <p className="small">
                  <Words>{exampleNote}</Words>
                </p>
              </div>
            ) : (
              <Phone id={service.phone} />
            )}
          </div>
        </section>
        {One && <One key="more1" />}
        <section key="steps" className={`band sv-steps ${steps}`}>
          <div className="wrap">
            <Heading level={2} at="service.whatWeDoForYou">
              {said("steps", "whatWeDoForYou")}
            </Heading>
            <ol className="big4">
              {service.steps.map((step, index) => (
                <li key={step}>
                  <b>{index + 1}</b>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        {Two && <Two key="more2" />}
        <section key="needs" className={`band lilac sv-needs ${needs}`}>
          <div className="wrap split">
            <div>
              <Heading level={2} at="service.whatWeNeedFromYou">
                {said("needs", "whatWeNeedFromYou")}
              </Heading>
              <ul className="rows">
                {service.needs.map((need) => (
                  <li key={need} style={{ fontSize: 21, fontWeight: 600 }}>
                    {need}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Heading level={2} at="service.whenItStartsWorking">
                {said("when", "whenItStartsWorking")}
              </Heading>
              <p className="lead" style={{ color: "var(--ink)" }}>
                {service.when}
              </p>
            </div>
          </div>
        </section>
        {Three && <Three key="more3" />}
        {Four && <Four key="more4" />}
        <section key="fit" className="band">
          <div className="wrap">
            <Heading level={2} at="service.isItRightForYou">
              {said("fit", "isItRightForYou")}
            </Heading>
            <div className="yesno">
              <div className="y">
                <Heading level={3} at="service.yesIf">
                  {t.yesIf}
                </Heading>
                <p>{service.yes}</p>
              </div>
              <div className="n0">
                <Heading level={3} at="service.maybeNotIf">
                  {t.maybeNotIf}
                </Heading>
                <p>{service.no}</p>
              </div>
            </div>
          </div>
        </section>
        {service.faq.length > 0 && (
          <Faq
            key="faq"
            at="service.questionsAbout"
            title={fill(t.questionsAbout, { service: inSentence(service.name) })}
            list={service.faq}
          />
        )}
        <section key="plan" className="band ice">
          <div className="wrap split mid">
            <div>
              <Heading level={2} at="service.addItToAnyPlan">
                {plan ? includedIn[plan.id] : t.addItToAnyPlan}
              </Heading>
              <p className="lead">{plan ? priceLine(t, settings, plan) : t.from99AMonthCustom}</p>
              <p className="mt-s" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                {plan && (
                  <Link href={`/buy/${plan.id}`} className="btn solid">
                    {fill(t.get, { plan: plan.name })}
                  </Link>
                )}
                <Link href="/plans#compare" className="btn line">
                  {t.compareEveryPlan}
                </Link>
              </p>
            </div>
            <div>
              <Heading level={3} at="service.worksWellWith">
                {t.worksWellWith}
              </Heading>
              <ul className="rows">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link href={`/services/${item.id}`}>
                      <strong>{item.name}</strong>
                    </Link>
                    <br />
                    {item.why ? <Words>{item.why}</Words> : item.gain}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <PageSchema path={`/services/${service.id}`} />
      </Arrange>
    </div>
  );
}
