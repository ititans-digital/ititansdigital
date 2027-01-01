/**
 * The menu of the dashboard, in parts. A group is one item in the menu, and its links are the tabs at the top of
 * its screens. A group without a name shows its links right away: [address, name, icon, what it is for].
 */
export const adminNav = [
  { links: [["/admin", "Overview", "home", "Numbers and what to do next"]] },
  {
    part: "Customers",
    links: [
      ["/admin/leads", "Leads", "people", "Everyone who sent a form or placed an order"],
      ["/admin/bookings", "Bookings", "calendar", "Calls coming up and past calls"],
      ["/admin/payments", "Payments", "card", "Your CRM, orders and payment links"],
      ["/admin/forms", "Forms", "form", "Fields, format and emails of every form, calculator and Calendly"],
    ],
  },
  {
    part: "Website",
    name: "Pages",
    icon: "page",
    links: [
      ["/admin/content", "All pages", "text", "Change the text of any page"],
      ["/admin/sections", "Page sections", "layers", "Hide or move the sections of a page"],
      ["/admin/content/industries", "Industry pages", "grid", "One page for each kind of business"],
      ["/admin/content/services", "Service pages", "tool", "One page for each service"],
      ["/admin/content/ownPages", "Your own pages", "plus", "Build new pages from blocks"],
      ["/admin/content/faqs", "Questions and answers", "help", "The questions on every page"],
      ["/admin/wording", "Words in forms", "text", "Words in forms, tools and the drawings on service pages"],
    ],
  },
  {
    name: "Blog",
    icon: "rows",
    links: [
      ["/admin/blog", "All posts", "rows", "Every post, draft and planned post"],
      ["/admin/blog/edit", "Write a post", "plus", "A new post for your blog"],
      ["/admin/blog/import", "Bring from WordPress", "again", "Copy your old posts and pictures"],
    ],
  },
  {
    name: "Stories and media",
    icon: "video",
    links: [
      ["/admin/content/stories", "Client stories", "quote", "Results and what clients say"],
      ["/admin/videos", "Testimonial videos", "video", "Upload a video and put it on the website"],
      ["/admin/images", "Pictures", "image", "Upload and copy pictures"],
    ],
  },
  {
    name: "Design",
    icon: "brush",
    links: [
      ["/admin/content/design", "Colors, logo and fonts", "brush", "The look of the whole website"],
      ["/admin/content/navigation", "Menu and footer", "menu", "Links at the top and bottom"],
    ],
  },
  {
    part: "Get found",
    name: "SEO",
    icon: "search",
    links: [
      ["/admin/seo/audit", "Site check", "check", "A score for every page and what to fix"],
      ["/admin/seo", "Titles and descriptions", "search", "How each page looks in Google"],
      ["/admin/seo/bulk", "Edit many pages", "rows", "Titles and descriptions on one screen"],
      ["/admin/seo/links", "Links", "link", "Which pages link to which"],
      ["/admin/seo/redirects", "Redirects", "arrow", "Send old addresses to new ones"],
      ["/admin/seo/crawlers", "Sitemap and robots.txt", "map", "What Google and AI tools may read"],
    ],
  },
  {
    name: "Google",
    icon: "screen",
    links: [
      ["/admin/seo/google", "Search Console", "screen", "Clicks, search words and positions from Google"],
      ["/admin/seo/speed", "Page speed", "clock", "Google’s speed test for every page"],
      ["/admin/seo/settings", "Search settings", "sliders", "Automatic titles and how results look"],
      ["/admin/seo/business", "Business for Google", "pin", "Business facts and search markup"],
      ["/admin/seo/codes", "Codes and tracking", "code", "Analytics, proof for Google, Meta pixel"],
    ],
  },
  {
    part: "Business",
    name: "Business",
    icon: "building",
    links: [
      ["/admin/content/settings", "Plans and offer", "tag", "Prices, the offer and booking hours"],
      ["/admin/content/site", "Company details", "building", "Phone, email, address and hours"],
    ],
  },
  {
    name: "Settings",
    icon: "sliders",
    links: [
      ["/admin/content/status", "Open or close website", "power", "Close it while you work on it"],
      ["/admin/email", "Email alerts", "mail", "Get an email for every form"],
      ["/admin/history", "History", "clock", "Undo any of the last 60 changes"],
      ["/admin/backup", "Backup", "save", "Download the website or put it back"],
      ["/admin/database", "Database", "layers", "Keep everything in the database of your hosting"],
      ["/admin/account", "Password", "lock", "Change your password"],
    ],
  },
];

const links = adminNav.flatMap(({ links: list }) => list);

/** The group a screen belongs to, when it has tabs. */
export const groupFor = (href) =>
  adminNav.find(({ name, links: list }) => name && list.some(([address]) => address === href));

/** The menu link a screen belongs to. */
export const linkFor = (pathname) =>
  links
    .filter(([href]) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b[0].length - a[0].length)[0];
