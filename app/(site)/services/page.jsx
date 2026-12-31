import { Heading } from "@/components/Heading";
import { Fragment } from "react";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Phone } from "@/components/Phone";
import { Platforms } from "@/components/Platforms";
import { Value } from "@/components/Value";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
import { servicesIn } from "@/lib/services";
export const generateMetadata = () => pageMeta("/services");
const Summary = async ({ service }) => {
  const t = await getCopy("services");
  const { includedIn } = await getContent();
  return (
    <div>
      <Heading level={3} at="services.serviceNames">
        {service.name}
      </Heading>
      <p className="gain1">{service.gain}</p>
      <p>{service.what}</p>
      <p className="in1">{includedIn[service.plan] ?? t.addOnForAnyPlan}</p>
      <div className="doors">
        <Explore to={service.plan ? `/plans#plan-${service.plan}` : "/plans"} />
        <Link
          href={`/services/${service.id}`}
          className="go1 cover"
          aria-label={`See how ${service.name} works`}
        >
          {t.seeHowItWorks}
        </Link>
      </div>
    </div>
  );
};

/** One stage: its main service large, the others as tiles. */
async function ServiceGroup({ group }) {
  const { services } = await getContent();
  const [main, ...others] = servicesIn(services, group.id);
  if (!main) return null;
  return (
    <section id={group.id} className={`act ${group.id}`}>
      <div className="wrap">
        <header>
          <Heading level={2} at="services.groupNames">
            {group.name}
          </Heading>
          <p>{group.line}</p>
        </header>
        <div id={main.id} className="star1">
          <Summary service={main} />
          <Phone id={main.phone} />
        </div>
        <div className={`tiles n${others.length}`}>
          {others.map((service) => (
            <div key={service.id} id={service.id} className="tile">
              <div className="peek">
                <Phone id={service.phone} />
              </div>
              <Summary service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default async function ServicesPage() {
  const t = await getCopy("services");
  const { serviceGroups, settings } = await getContent();
  return (
    <Arrange page="services">
      <section key="hero" className="ink stage">
        <div className="wrap">
          <Platforms>
            <Heading level={1} at="services.youGrow">
              {t.youGrow} <span>{t.weGrow}</span>
            </Heading>
            <p className="promise1">{t.wePromiseYouLeadsIf}</p>
            <p className="mt-s">
              <Link href="/plans" className="btn">
                {t.explorePlans}
              </Link>{" "}
              <Link href="/contact" style={{ marginLeft: 18 }}>
                {t.bookACall}
              </Link>
            </p>
          </Platforms>
          <p className="small fine">
            {t.freeMeansNoManagementFee} <Link href="/plans#promise">{t.seeTheFullPromise}</Link>
          </p>
        </div>
      </section>
      <Fragment key="list">
        {serviceGroups.map((group) => (
          <ServiceGroup key={group.id} group={group} />
        ))}
      </Fragment>
      <section key="calculator" className="band lilac" id="calculator">
        <div className="wrap split">
          <div>
            <Heading level={2} at="services.whatWouldThatBeWorth">
              {t.whatWouldThatBeWorth}
            </Heading>
            <p className="lead">{t.moveTheSliderToSee}</p>
            <p className="mt-s">
              <Link href="/plans#compare">
                <strong>{t.seeWhichPlanIncludesWhat}</strong>
              </Link>
            </p>
          </div>
          <Value settings={settings} first="hvac" />
        </div>
      </section>
      <section key="next" className="band purple">
        <div className="wrap">
          <Heading level={2} at="services.notSureWhatYouNeed">
            {t.notSureWhatYouNeed}
          </Heading>
          <p className="lead">{t.answerAFewQuestionsAnd}</p>
          <p
            className="mt-s"
            style={{ display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center" }}
          >
            <Link href="/qualify" className="btn">
              {t.checkIfYouQualify}
            </Link>
            <Link href="/contact">{t.orBookACall}</Link>
          </p>
        </div>
      </section>
      <PageSchema path="/services" />
    </Arrange>
  );
}
