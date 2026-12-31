/** @jsxImportSource @/lib/wording */
import Link from "next/link";

export const Explore = ({ plan, to, pale }) => (
  <Link className={`explore ${pale ? "pale" : ""}`} href={to ?? (plan ? `/plans#plan-${plan}` : "/plans")}>
    Explore plans
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  </Link>
);
