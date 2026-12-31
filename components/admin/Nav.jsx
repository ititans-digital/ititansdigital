"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/admin/Icon";
import { adminNav, groupFor, linkFor } from "@/lib/admin-nav";

export function Nav({ newLeads }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState("");
  const isOpen = openOn === pathname;
  const current = linkFor(pathname)?.[0];
  const group = groupFor(current);
  const item = (href, name, icon, isHere) => (
    <Link key={name} href={href} prefetch={false} aria-current={isHere ? "page" : undefined}>
      <Icon name={icon} size={20} />
      <span>{name}</span>
      {href === "/admin/leads" && newLeads > 0 && <b>{newLeads} new</b>}
    </Link>
  );
  return (
    <div className={isOpen ? "side-menu open" : "side-menu"}>
      <button
        type="button"
        className="menu-button"
        aria-expanded={isOpen}
        onClick={() => setOpenOn(isOpen ? "" : pathname)}
      >
        <Icon name={isOpen ? "close" : "menu"} /> {isOpen ? "Close" : "Menu"}
      </button>
      <nav aria-label="Dashboard">
        {adminNav.flatMap((entry) => [
          entry.part && <p key={`part-${entry.part}`}>{entry.part}</p>,
          ...(entry.name
            ? [item(entry.links[0][0], entry.name, entry.icon, entry === group)]
            : entry.links.map(([href, name, icon]) => item(href, name, icon, href === current))),
        ])}
      </nav>
    </div>
  );
}

/** The screens of one menu item, side by side. */
export function SectionTabs() {
  const current = linkFor(usePathname())?.[0];
  const group = groupFor(current);
  if (!group) return null;
  return (
    <nav className="section-tabs" aria-label={group.name}>
      {group.links.map(([href, name]) => (
        <Link key={href} href={href} prefetch={false} aria-current={href === current ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
