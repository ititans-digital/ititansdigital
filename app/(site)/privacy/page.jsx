import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/privacy");
export default async function PrivacyPage() {
  const t = await getCopy("privacy");
  const { site } = await getContent();
  return (
    <>
      <section className="band">
        <div className="wrap narrow prose">
          <Heading level={1} at="privacy.privacyPolicy">
            {t.privacyPolicy}
          </Heading>
          <p className="small">{t.lastUpdatedDecember292026}</p>
          <p>{t.thisPageExplainsWhatItitans}</p>
          <Heading level={2} at="privacy.whatWeCollect">
            {t.whatWeCollect}
          </Heading>
          <ul>
            <li>{t.whatYouTypeInYour}</li>
            <li>{t.howYouFoundUsThe}</li>
            <li>{t.whatYouDoHerePages}</li>
            <li>{t.ifYouUseTheWebsite}</li>
          </ul>
          <Heading level={2} at="privacy.howWeUseIt">
            {t.howWeUseIt}
          </Heading>
          <ul>
            <li>{t.toShowAndSendThe}</li>
            <li>{t.toContactYouAboutYour}</li>
            <li>{t.toSendTipsByEmail}</li>
            <li>{t.toImproveThisWebsiteAnd}</li>
          </ul>
          <Heading level={2} at="privacy.textsAndCalls">
            {t.textsAndCalls}
          </Heading>
          <p>{t.weOnlySendMarketingTexts}</p>
          <Heading level={2} at="privacy.whoHelpsUs">
            {t.whoHelpsUs}
          </Heading>
          <p>{t.weUseOtherCompaniesTo}</p>
          <Heading level={2} at="privacy.whatIsSavedInYour">
            {t.whatIsSavedInYour}
          </Heading>
          <p>{t.weSaveYourAnswersIn}</p>
          <Heading level={2} at="privacy.yourChoices">
            {t.yourChoices}
          </Heading>
          <p>
            {t.email} <a href={`mailto:${site.email}`}>{site.email}</a> {t.toSeeCorrectOrDelete}
          </p>
          <Heading level={2} at="privacy.contact">
            {t.contact}
          </Heading>
          <p>
            {t.ititansDigitalFriscoTexas} {site.phone}.
          </p>
        </div>
      </section>
      <PageSchema path="/privacy" />
    </>
  );
}
