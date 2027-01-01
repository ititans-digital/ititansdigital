import { forms } from "@/lib/forms";

/** Everything that can be edited in the dashboard: key, name, what it is, and where to see it. */
const pageText = [
  ["home", "Home", "/"],
  ["services", "Services page", "/services"],
  ["service", "Every service page", "/services/google-local-ads"],
  ["industries", "Industries page", "/industries"],
  ["industry", "Every industry page", "/plumbing"],
  ["plans", "Plans and our promise", "/plans"],
  ["results", "Results", "/results"],
  ["about", "About", "/about"],
  ["contact", "Contact", "/contact"],
  ["qualify", "Find your plan", "/find-your-plan"],
  ["calculator", "Value calculator", "/calculator"],
  ["tools", "Free tools page", "/tools"],
  ["tool", "Each free tool", "/tools/lsa-check"],
  ["checklist", "Checklist", "/checklist"],
  ["blog", "Blog: headings and buttons", "/blog"],
  ["privacy", "Privacy policy", "/privacy"],
  ["terms", "Terms", "/terms"],
  ["notFound", "Page not found", "/no-such-page"],
  ["adReviews", "Ad page: reviews", "/go/reviews"],
  ["adCalculator", "Ad page: calculator", "/go/calculator"],
  ["adCaseStudies", "Ad page: case studies", "/go/case-studies"],
].map(([key, name, view]) => ({ key: `copy.${key}`, name, view, area: "Pages" }));

const blockText = [
  ["layout", "Offer line and small print", "/"],
  ["easySteps", "Your part is easy: three steps", "/#how"],
  ["portfolio", "Client results with real numbers", "/results"],
  ["planCards", "Plan cards", "/plans"],
  ["freeChecks", "Free checks", "/plumbing"],
  ["story", "Client stories: headings", "/results"],
  ["adSpend", "Ad spend managed", "/about"],
  ["contactDetails", "Contact details", "/contact"],
  ["bookSection", "Booking on ad pages", "/go/reviews"],
].map(([key, name, view]) => ({ key: `copy.${key}`, name, view, area: "Blocks used on several pages" }));

export const sections = [
  { key: "settings", name: "Plans, offer and booking hours", view: "/plans", area: "Business" },
  { key: "site", name: "Company details", view: "/contact", area: "Business" },
  { key: "navigation", name: "Menu and footer", view: "/", area: "Business" },
  { key: "notice", name: "Preview note at the top", view: "/", area: "Business" },
  { key: "design", name: "Colors, logo and fonts", view: "/", area: "Look" },
  { key: "status", name: "Open or close the website", view: "/", area: "Look" },
  { key: "ownPages", name: "Your own pages", view: "/", area: "Lists", items: true },
  { key: "industries", name: "Industries", view: "/industries", area: "Lists", items: true },
  { key: "industryGroups", name: "Industry groups", view: "/industries", area: "Lists" },
  { key: "services", name: "Services", view: "/services", area: "Lists", items: true },
  { key: "serviceGroups", name: "Service groups", view: "/services", area: "Lists" },
  { key: "includedIn", name: "“Included in” labels", view: "/services/seo", area: "Lists" },
  { key: "stories", name: "Client stories and videos", view: "/results", area: "Lists", items: true },
  { key: "faqs", name: "Questions and answers", view: "/plans", area: "Lists" },
  { key: "planFeatures", name: "Plan comparison table", view: "/plans#compare", area: "Lists" },
  ...pageText,
  ...blockText,
];

/** Sections with their own screens. */
export const otherNames = {
  seo: "Search settings",
  redirects: "Redirects",
  layouts: "Page sections",
  wording: "Words in forms and tools",
};

export const sectionName = (key) =>
  sections.find((item) => item.key === key)?.name ??
  otherNames[key] ??
  (key.startsWith("page:") ? `Search settings of ${key.slice(5)}` : (forms[key.slice(5)]?.name ?? key));

/** Drawings a service can show on its phone screen. */
export const phoneScreens = [
  "lsa",
  "maps",
  "search",
  "ai",
  "chatgpt",
  "apple",
  "facebook",
  "website",
  "landing",
  "instagram",
  "reddit",
  "video",
  "text",
  "call",
  "crm",
  "review",
  "email",
  "desk",
  "tracking",
  "report",
];
