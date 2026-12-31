import Link from "next/link";
import { Menu } from "@/components/Menu";
import { ServicesMenu } from "@/components/ServicesMenu";
import { getContent } from "@/lib/content";

export async function Header() {
  const { design, navigation, serviceGroups, services, site } = await getContent();
  const groups = serviceGroups
    .map((group) => ({ ...group, list: services.filter((item) => item.group === group.id) }))
    .filter((group) => group.list.length);
  const hasList = (href) => href === "/services" && navigation.servicesMenu && groups.length > 0;
  const pageLink = ([href, name]) => (
    <Link key={href} href={href}>
      {name}
    </Link>
  );
  const serviceLinks = (list) =>
    list.map((item) => (
      <li key={item.id}>
        <Link href={`/services/${item.id}`} prefetch={false}>
          {item.name}
        </Link>
      </li>
    ));
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/">
          <img
            src={design.logo}
            alt={`${site.name} home`}
            width={design.logoWidth}
            height={Math.round((design.logoWidth * 56) / 116)}
          />
        </Link>
        <nav aria-label="Main">
          {navigation.menu.map((item) =>
            hasList(item[0]) ? (
              <ServicesMenu key={item[0]} name={navigation.allServices} link={pageLink(item)}>
                <div className="wrap">
                  {groups.map((group) => (
                    <div key={group.id}>
                      <p>{group.name}</p>
                      <ul>{serviceLinks(group.list)}</ul>
                    </div>
                  ))}
                  <Link className="drop-all" href="/services">
                    {navigation.allServices}
                  </Link>
                </div>
              </ServicesMenu>
            ) : (
              pageLink(item)
            ),
          )}
        </nav>
        <div className="acts">
          <Link href="/contact">{navigation.callButton}</Link>
          <Link href="/qualify" className="btn">
            {navigation.mainButton}
          </Link>
        </div>
        <Menu>
          {navigation.menu.map((item) =>
            hasList(item[0]) ? (
              <details key={item[0]} className="sub">
                <summary>{item[1]}</summary>
                <Link href="/services">{navigation.allServices}</Link>
                {groups.map((group) => (
                  <div key={group.id}>
                    <p>{group.name}</p>
                    <ul>{serviceLinks(group.list)}</ul>
                  </div>
                ))}
              </details>
            ) : (
              pageLink(item)
            ),
          )}
          <Link href="/contact">{navigation.callButton}</Link>
        </Menu>
      </div>
    </header>
  );
}
