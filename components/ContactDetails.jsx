/** @jsxImportSource @/lib/wording */
import { OfficeAddress } from "@/components/OfficeAddress";
import { getContent, getCopy } from "@/lib/content";
const Drawing = ({ children, ...props }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
export const ContactDetails = async () => {
  const t = await getCopy("contactDetails");
  const { site } = await getContent();
  return (
    <dl className="contact">
      <Drawing strokeLinejoin="round">
        <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
      </Drawing>
      <dt>{t.phone}</dt>
      <dd>
        <a href={site.phoneHref}>{site.phone}</a>
        <small>{t.ourAiReceptionistAnswers}</small>
      </dd>
      <Drawing>
        <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
      </Drawing>
      <dt>{t.email}</dt>
      <dd>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </dd>
      <Drawing>
        <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
        <circle cx="12" cy="10" r="2.5" />
      </Drawing>
      <dt>{t.office}</dt>
      <dd>
        <OfficeAddress site={site} />
      </dd>
      <Drawing>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </Drawing>
      <dt>{t.hours}</dt>
      <dd>{site.hours}</dd>
    </dl>
  );
};
