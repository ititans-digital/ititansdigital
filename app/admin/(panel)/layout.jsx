import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { Finder } from "@/components/admin/Finder";
import { Icon } from "@/components/admin/Icon";
import { Nav, SectionTabs } from "@/components/admin/Nav";
import { adminNav } from "@/lib/admin-nav";
import { requireAdmin } from "@/lib/auth";
import { readBlog } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { readLeads } from "@/lib/leads";
import { sections } from "@/lib/sections";

/** Everything the search box at the top can open. */
function places({ industries, ownPages, services }, posts) {
  const screens = adminNav.flatMap(({ name: group, links }) =>
    links.map(([href, name]) => [href, name, group ?? "Dashboard"]),
  );
  const known = new Set(screens.map(([href]) => href));
  return [
    ...screens,
    ...sections
      .map(({ key, name, area }) => [`/admin/content/${key}`, name, `Text: ${area}`])
      .filter(([href]) => !known.has(href)),
    ...industries.map((item) => [`/admin/content/industries?item=${item.id}`, item.nav, "Industry page"]),
    ...services.map((item) => [`/admin/content/services?item=${item.id}`, item.name, "Service page"]),
    ...ownPages.map((item) => [`/admin/content/ownPages?item=${item.id}`, item.name, "Your own page"]),
    ...posts.map((post) => [`/admin/blog/edit?post=${post.id}`, post.title, "Blog post"]),
  ];
}

export default async function PanelLayout({ children }) {
  await requireAdmin();
  const [{ leads }, content, { posts }] = await Promise.all([readLeads(), getContent(), readBlog()]);
  const { closed } = content.status;
  return (
    <div className="frame">
      <a className="skip" href="#screen">
        Skip to the screen
      </a>
      <aside className="side">
        <Link href="/admin" className="brand">
          <img src={content.design.logoLight || content.design.logo} alt={`${content.site.name} dashboard`} />
        </Link>
        <Nav newLeads={leads.filter((lead) => lead.status === "new").length} />
      </aside>
      <div className="body">
        <header className="topbar">
          <Finder list={places(content, posts)} />
          <Link href="/admin/content/status" className={closed ? "site-state closed" : "site-state"}>
            {closed ? "Website is closed" : "Website is open"}
          </Link>
          <a className="icon-link" href="/" target="_blank" rel="noreferrer">
            <Icon name="open" /> <span>View website</span>
          </a>
          <form action={logout}>
            <button className="icon-link">
              <Icon name="out" /> <span>Sign out</span>
            </button>
          </form>
        </header>
        <main id="screen">
          <SectionTabs />
          {children}
        </main>
      </div>
    </div>
  );
}
