import { Heading } from "@/components/Heading";
import { getContent, getCopy } from "@/lib/content";
import { Calendar } from "@/components/Calendar";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/contact");
export default async function ContactPage() {
  const t = await getCopy("contact");
  const { faqs } = await getContent();
  return (
    <Arrange page="contact">
      <section key="book" className="band ice">
        <div className="wrap split bookp">
          <div className="bk1">
            <div>
              <Heading level={1} at="contact.bookAFreeCall">
                {t.bookAFreeCall}
              </Heading>
              <p className="lead">{t.n30MinutesPlainAnswersNo}</p>
              <p className="mt-s">{t.youllLeaveWithAPlan}</p>
            </div>
            <div className="mt bk2">
              <ContactDetails />
            </div>
          </div>
          <div className="card" style={{ flexGrow: 1.3 }}>
            <Calendar />
          </div>
        </div>
      </section>
      <section key="call" className="band">
        <div className="wrap">
          <Heading level={2} at="contact.whatHappensOnTheCall">
            {t.whatHappensOnTheCall}
          </Heading>
          <ol className="clock">
            <li>
              <b>
                0<small>{t.to10Min}</small>
              </b>
              <Heading level={3} at="contact.yourBusiness">
                {t.yourBusiness}
              </Heading>
              <p>{t.whatYouDoWhereYou}</p>
            </li>
            <li>
              <b>
                10<small>{t.to20Min}</small>
              </b>
              <Heading level={3} at="contact.yourNumbers">
                {t.yourNumbers}
              </Heading>
              <p>{t.whatAJobIsWorth}</p>
            </li>
            <li>
              <b>
                20<small>{t.to30Min}</small>
              </b>
              <Heading level={3} at="contact.yourPlan">
                {t.yourPlan}
              </Heading>
              <p>{t.thePlanThatFitsWhat}</p>
            </li>
          </ol>
          <Heading level={3} at="contact.handyToHaveReady" style={{ marginTop: 56, fontSize: 28 }}>
            {t.handyToHaveReady}
          </Heading>
          <p>{t.aGuessIsFineFor}</p>
          <ul className="rows" style={{ maxWidth: 640 }}>
            <li>{t.roughlyHowManyCallsYou}</li>
            <li>{t.whatAnAverageJobIs}</li>
            <li>{t.whatYouSpendOnMarketing}</li>
            <li>{t.yourLicenseAndInsuranceIf}</li>
          </ul>
        </div>
      </section>
      <Faq key="faq" at="contact.beforeYouBook" title={t.beforeYouBook} list={faqs.booking} />
      <section key="write" className="band lilac" id="write">
        <div className="wrap narrow">
          <Heading level={2} at="contact.ratherWriteToUs" style={{ fontSize: 38 }}>
            {t.ratherWriteToUs}
          </Heading>
          <p className="lead">{t.sendAMessageAndA}</p>
          <ContactForm />
        </div>
      </section>
      <PageSchema path="/contact" />
    </Arrange>
  );
}
