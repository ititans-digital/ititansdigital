import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import Link from "next/link";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/terms");
export default async function TermsPage() {
  const t = await getCopy("terms");
  const { site } = await getContent();
  return (
    <>
      <section className="band">
        <div className="wrap narrow prose">
          <Heading level={1} at="terms.websiteTerms">
            {t.websiteTerms}
          </Heading>
          <p className="small">{t.lastUpdatedDecember292026}</p>
          <p>{t.theseTermsCoverYourUse}</p>
          <Heading level={2} at="terms.freeTools">
            {t.freeTools}
          </Heading>
          <p>{t.ourToolsGiveEstimatesFrom}</p>
          <Heading level={2} at="terms.ourLeadPromise">
            {t.ourLeadPromise}
          </Heading>
          <p>
            {t.theLeadPromiseIsDescribed} <Link href="/plans#promise">{t.plansPage}</Link>
            {t.itAppliesOnlyToClients}
          </p>
          <Heading level={2} at="terms.pricesAndOffers">
            {t.pricesAndOffers}
          </Heading>
          <p>{t.pricesAreForOurMonthly}</p>
          <Heading level={2} at="terms.usingThisSite">
            {t.usingThisSite}
          </Heading>
          <p>{t.pleaseGiveUsCorrectInformation}</p>
          <Heading level={2} at="terms.ourContent">
            {t.ourContent}
          </Heading>
          <p>{t.theWordsDesignAndLogo}</p>
          <Heading level={2} at="terms.contact">
            {t.contact}
          </Heading>
          <p>
            {t.ititansDigitalFriscoTexas} <a href={`mailto:${site.email}`}>{site.email}</a>, {site.phone}.
          </p>
        </div>
      </section>
      <PageSchema path="/terms" />
    </>
  );
}
