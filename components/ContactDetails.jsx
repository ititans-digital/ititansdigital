/** @jsxImportSource @/lib/wording */
import { EmailIcon, HoursIcon, PhoneIcon, PlaceIcon } from "@/components/ContactIcons";
import { OfficeAddress } from "@/components/OfficeAddress";
import { getContent, getCopy } from "@/lib/content";

export const ContactDetails = async () => {
  const t = await getCopy("contactDetails");
  const { site } = await getContent();
  return (
    <dl className="contact">
      <PhoneIcon />
      <dt>{t.phone}</dt>
      <dd>
        <a href={site.phoneHref}>{site.phone}</a>
        <small>{t.ourAiReceptionistAnswers}</small>
      </dd>
      <EmailIcon />
      <dt>{t.email}</dt>
      <dd>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </dd>
      <PlaceIcon />
      <dt>{t.office}</dt>
      <dd>
        <OfficeAddress site={site} />
      </dd>
      <HoursIcon />
      <dt>{t.hours}</dt>
      <dd>{site.hours}</dd>
    </dl>
  );
};
