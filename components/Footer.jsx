import Link from "next/link";
import { OfficeAddress } from "@/components/OfficeAddress";
import { getContent, getCopy } from "@/lib/content";
import { fill } from "@/lib/text";

const Links = ({ title, links }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map(([href, name]) => (
        <li key={href}>
          <Link href={href}>{name}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export async function Footer() {
  const t = await getCopy("layout");
  const { design, industries, navigation, site } = await getContent();
  return (
    <footer className="foot purple">
      <div className="wrap" style={{ paddingBlock: 56 }}>
        <div className="cols">
          <div>
            <img src={design.logoLight} alt={site.name} width={140} height={68} />
            <p style={{ marginTop: 14 }}>
              <a href={site.phoneHref}>{site.phone}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              <OfficeAddress site={site} />
            </p>
          </div>
          <Links
            title={navigation.industriesTitle}
            links={[
              ...industries.slice(0, navigation.industriesShown).map((item) => [`/${item.id}`, item.nav]),
              ["/industries", <strong key="all">{navigation.allIndustries}</strong>],
            ]}
          />
          <Links title={navigation.toolsTitle} links={navigation.tools} />
          <Links title={navigation.companyTitle} links={navigation.company} />
        </div>
        <p className="small" style={{ marginTop: 36 }}>
          {fill(t.disclaimer, { company: site.name })}
        </p>
      </div>
    </footer>
  );
}
