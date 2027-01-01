import Link from "next/link";
import { EmailIcon, HoursIcon, PhoneIcon, PlaceIcon } from "@/components/ContactIcons";
import { OfficeAddress } from "@/components/OfficeAddress";
import { getContent, getCopy } from "@/lib/content";
import { fill } from "@/lib/text";

/** These links of the company list go in the last line, next to the small print. */
const isLegal = ([href]) => href === "/privacy" || href === "/terms";

const List = ({ links }) => (
  <ul>
    {links.map(([href, name]) => (
      <li key={href}>
        <Link href={href}>{name}</Link>
      </li>
    ))}
  </ul>
);

const Links = ({ title, links, ...rest }) =>
  links.length > 0 && (
    <div {...rest}>
      <h2>{title}</h2>
      <List links={links} />
    </div>
  );

export async function Footer() {
  const t = await getCopy("layout");
  const { design, industries, navigation, site } = await getContent();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-talk">
          <p>{t.footerTitle}</p>
          <div>
            <a className="foot-phone" href={site.phoneHref}>
              <PhoneIcon /> {site.phone}
            </a>
            <Link className="btn" href="/contact">
              {navigation.mainButton}
            </Link>
          </div>
        </div>
        <div className="cols">
          <div className="foot-reach">
            <Link href="/">
              <img src={design.logoLight} alt={`${site.name} home`} width={140} height={68} />
            </Link>
            <ul>
              <li>
                <EmailIcon size={20} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <PlaceIcon size={20} />
                <span>
                  <OfficeAddress site={site} />
                </span>
              </li>
              <li>
                <HoursIcon size={20} />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
          <Links
            className="foot-wide"
            title={navigation.industriesTitle}
            links={[
              ...industries.slice(0, navigation.industriesShown).map((item) => [`/${item.id}`, item.nav]),
              ["/industries", <strong key="all">{navigation.allIndustries}</strong>],
            ]}
          />
          <Links title={navigation.toolsTitle} links={navigation.tools} />
          <Links title={navigation.companyTitle} links={navigation.company.filter((item) => !isLegal(item))} />
        </div>
        <div className="foot-end">
          <p>{fill(t.disclaimer, { company: site.name })}</p>
          <div>
            <span>© {site.name}</span>
            <List links={navigation.company.filter(isLegal)} />
          </div>
        </div>
      </div>
    </footer>
  );
}
