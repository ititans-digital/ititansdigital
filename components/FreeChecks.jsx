import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Phone } from "@/components/Phone";
export const FreeChecks = async ({ title, at, lead, look, plans = "/plans" }) => {
  const t = await getCopy("freeChecks");
  return (
    <section className="band ice">
      <div className="wrap">
        <Heading level={2} at={at ?? "freeChecks.title"}>
          {title ?? t.title}
        </Heading>
        <p className="lead">{lead ?? t.lead}</p>
        <div className="tiles n3">
          {t.checks.map((check) => (
            <div key={check.id} className="tile">
              <div className="peek">
                <Phone id={check.phone} look={look} />
              </div>
              <div>
                <Heading level={3} at="freeChecks.checkTitles">
                  {check.title}
                </Heading>
                <p style={{ marginTop: 10 }}>{check.text}</p>
                <div className="doors">
                  <Link href={`/tools/${check.id}`} className="btn line cover">
                    {check.button}
                  </Link>
                  <Explore to={plans} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
