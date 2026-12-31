import Link from "next/link";
import { Icon } from "@/components/admin/Icon";

/** Top of every screen: where you are, what the screen is for, and its main buttons. */
export const PageHead = ({ title, back, tag, actions, children }) => (
  <header className="page-head">
    {back && (
      <Link className="back" href={back[0]}>
        <Icon name="back" size={16} /> {back[1]}
      </Link>
    )}
    <div className="head">
      <div>
        <h1>
          {title}
          {tag}
        </h1>
        {children && <p>{children}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </div>
  </header>
);

/** Everything about one page of the website, side by side: its text, its sections and its search settings. */
export const PageTabs = ({ at, text, sections, search }) => (
  <nav className="tabs" aria-label="This page">
    {[
      ["text", "Text", text],
      ["sections", "Sections", sections],
      ["search", "Search (SEO)", search],
    ]
      .filter(([, , href]) => href)
      .map(([key, name, href]) => (
        <Link key={key} href={href} prefetch={false} aria-current={key === at ? "page" : undefined}>
          {name}
        </Link>
      ))}
  </nav>
);

/** Shown in place of a list that has nothing in it: what will be here, and what to do now. */
export const Empty = ({ icon, title, action, children }) => (
  <section className="panel empty">
    <span>
      <Icon name={icon} size={24} />
    </span>
    <h2>{title}</h2>
    {children && <p>{children}</p>}
    {action}
  </section>
);
