/** @jsxImportSource @/lib/wording */
"use client";

import { usePathname } from "next/navigation";

/** Phone menu. The key closes it again after a visitor opens another page. */
export function Menu({ children }) {
  return (
    <details key={usePathname()} className="menu">
      <summary aria-label="Menu">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="var(--purple)"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M2 5h18M2 11h18M2 17h18" />
        </svg>
      </summary>
      <div className="sheet">{children}</div>
    </details>
  );
}
