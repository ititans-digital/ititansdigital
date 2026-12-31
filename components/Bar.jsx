/** @jsxImportSource @/lib/wording */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteData } from "@/components/SiteData";

export function Bar() {
  const { site, navigation } = useSiteData();
  return /(qualify|booking|calculator|buy|tools[/-])/.test(usePathname()) ? null : (
    <div className="bar">
      <Link className="btn" href="/qualify">
        {navigation.mainButton}
      </Link>
      <a className="btn line" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
        </svg>
      </a>
    </div>
  );
}
