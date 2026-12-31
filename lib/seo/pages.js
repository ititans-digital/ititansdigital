import "server-only";
import { categoriesOf, livePosts, postPath } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { defaults } from "@/lib/defaults";
import { fill } from "@/lib/text";

/** Pages with their own file: address, name, default title and description, and the text they use. */
const mainPages = [
  ["/", "Home", "", "", "copy.home"],
  [
    "/services",
    "Services",
    "Services: ads, websites and calls",
    "Google, Facebook and ChatGPT ads, Google Maps, SEO, websites, reviews and an AI receptionist. See every service and which plan has it.",
    "copy.services",
  ],
  [
    "/results",
    "Results",
    "Client results",
    "Real numbers from active iTitans Digital clients, and how we count results.",
    "copy.results",
  ],
  [
    "/plans",
    "Plans",
    "Plans and our promise",
    "Four monthly plans with one promise: new calls in 100 days, or we work free until you get them. Compare every feature.",
    "copy.plans",
  ],
  [
    "/industries",
    "Industries",
    "Industries we help",
    "Every kind of business Google accepts for Local Services Ads: home services, lawyers, health care, auto, beauty and more.",
    "copy.industries",
  ],
  [
    "/about",
    "About",
    "About us",
    "iTitans Digital is a marketing company in Frisco, Texas. You do the business, we do the tech.",
    "copy.about",
  ],
  [
    "/contact",
    "Contact",
    "Book a call",
    "Book a free 30-minute call with iTitans Digital, or send us a message.",
    "copy.contact",
  ],
  [
    "/find-your-plan",
    "Find your plan",
    "Find your plan",
    "Answer a few questions to see which plan fits your company, then buy it or pick a time to talk.",
    "copy.qualify",
  ],
  [
    "/calculator",
    "Value calculator",
    "Value calculator",
    "How many more jobs can you take on each month? See what they’d be worth, and what it would take to get them.",
    "copy.calculator",
  ],
  [
    "/tools",
    "Free tools",
    "Free tools",
    "Free checks for local businesses: what more jobs are worth, Google ads eligibility, missed call cost and website score.",
    "copy.tools",
  ],
  [
    "/checklist",
    "Get-ready checklist",
    "Get-ready checklist",
    "Eight free steps that help any local business get more calls, before spending on ads.",
    "copy.checklist",
  ],
  [
    "/blog",
    "Blog",
    "Blog",
    "Plain answers about websites, Google, AI search, ads and getting more calls, from iTitans Digital in Frisco, Texas.",
    "copy.blog",
  ],
  [
    "/privacy",
    "Privacy policy",
    "Privacy policy",
    "What iTitans Digital collects on this website, why, who helps us with it, and how to have it removed.",
    "copy.privacy",
  ],
  [
    "/terms",
    "Terms",
    "Website terms",
    "The rules for using the iTitans Digital website: our tools, prices, offers and promise, in plain words.",
    "copy.terms",
  ],
].map(([path, label, title, description, edit]) => ({ path, label, title, description, edit, type: "Main" }));

const adPages = [
  ["/go/reviews", "Ad page: reviews", "Watch what owners say", "", "copy.adReviews"],
  ["/go/calculator", "Ad page: calculator", "How many more jobs can you take on?", "", "copy.adCalculator"],
  ["/go/case-studies", "Ad page: case studies", "How they did it", "", "copy.adCaseStudies"],
  [
    "/go/grow",
    "Ad page: calculator for messages",
    "How many more jobs can you take on?",
    "Four quick questions. See what more work would be worth.",
    "settings",
  ],
].map(([path, label, title, description, edit]) => ({
  path,
  label,
  title,
  description,
  edit,
  type: "Ad page",
  noindex: true,
  nofollow: true,
}));

/** The title of a service or industry page. A short one gets a few more words, unless the title was changed. */
function longer(patterns, kind, item) {
  const title = fill(patterns[`${kind}Title`], item);
  const more = patterns[`${kind}More`];
  const isOriginal = patterns[`${kind}Title`] === defaults.seo.patterns[`${kind}Title`];
  return isOriginal && title.length + more.length <= 44 ? title + more : title;
}

/** Leaves out the last sentences of a description that is too long for Google. */
function shorter(text) {
  let short = text;
  while (short.length > 158 && /[.?!]\s/.test(short))
    short = short.replace(/([.?!])\s+(?:(?![.?!]\s).)*$/s, "$1");
  return short;
}

let memory = { content: null, posts: null, pages: null };

/** Every page of the website with its search settings: the default, then what the dashboard saved. */
export async function getPages() {
  const [content, posts] = await Promise.all([getContent(), livePosts()]);
  if (memory.content === content && memory.posts === posts) return memory.pages;
  const { industries, ownPages, services, settings, seo, site, pages: saved } = content;
  const list = [
    ...mainPages,
    ...services.map((item) => ({
      path: `/services/${item.id}`,
      label: item.name,
      title: longer(seo.patterns, "service", item),
      description: shorter(fill(seo.patterns.serviceDescription, item)),
      type: "Service",
      edit: `services?item=${item.id}`,
      service: item,
    })),
    ...Object.entries(content["copy.tool"].tools).map(([id, item]) => ({
      path: `/tools/${id}`,
      label: item.title,
      title: item.title,
      description: item.text,
      type: "Tool",
      edit: "copy.tool",
    })),
    ...industries.map((item) => ({
      path: `/${item.id}`,
      label: item.nav,
      title: longer(seo.patterns, "industry", { ...item, name: item.nav }),
      description: shorter(
        fill(seo.patterns.industryDescription, { ...item, name: item.nav, heading: item.h1 }),
      ),
      type: "Industry",
      edit: `industries?item=${item.id}`,
      industry: item,
    })),
    ...ownPages
      .filter((item) => item.show)
      .map((item) => ({
        path: `/${item.id}`,
        label: item.name,
        title: item.name,
        description: item.intro,
        type: "Own page",
        edit: `ownPages?item=${item.id}`,
        ownPage: item,
      })),
    ...categoriesOf(posts).map((item) => ({
      path: `/blog/category/${item.slug}`,
      label: `Blog: ${item.name}`,
      title: `${item.name} articles`,
      description: `${item.count} ${item.count === 1 ? "article" : "articles"} about ${item.name} from the ${site.name} blog, with plain answers for business owners.`,
      type: "Blog topic",
      edit: "copy.blog",
    })),
    ...posts.map((post) => ({
      path: postPath(post),
      label: post.title,
      title: post.title,
      fullTitle: post.seoTitle,
      description: post.description || post.excerpt,
      picture: post.image,
      type: "Blog post",
      edit: `/admin/blog/edit?post=${post.id}`,
      post: { title: post.title, date: post.date, modified: post.modified, author: post.author },
    })),
    ...settings.plans.map((plan) => ({
      path: `/buy/${plan.id}`,
      label: `Buy: ${plan.name}`,
      title: "Buy your plan",
      description: "",
      type: "Checkout",
      noindex: true,
      edit: "settings",
    })),
    ...adPages,
  ];
  const pages = list.map((page) => {
    const own = saved[page.path] ?? {};
    const defaultTitle =
      page.fullTitle ||
      (page.title ? `${page.title}${seo.titleEnding}` : fill(seo.patterns.home, { company: site.name }));
    const defaultDescription = page.description || seo.description;
    return {
      ...page,
      own,
      defaultNoindex: page.noindex ?? false,
      defaultNofollow: page.nofollow ?? false,
      defaultTitle,
      defaultDescription,
      title: own.title || defaultTitle,
      description: own.description || defaultDescription,
      noindex: own.noindex ?? page.noindex ?? false,
      nofollow: own.nofollow ?? page.nofollow ?? false,
      canonical: own.canonical || page.path,
      image: own.image || page.picture || seo.shareImage,
      keyword: own.keyword ?? "",
      inSitemap: own.sitemap ?? true,
    };
  });
  memory = { content, posts, pages };
  return pages;
}

export const getPage = async (path) => (await getPages()).find((page) => page.path === path);

/** Questions shown on a page, for the FAQ search markup. */
export async function pageQuestions(page) {
  const { faqs, layouts } = await getContent();
  const layout = page.service ? "service" : page.industry ? "industry" : page.path.slice(1) || "home";
  // Google wants this markup only for questions people can see on the page.
  if (layouts[layout]?.some(([id, shown]) => id === "faq" && !shown)) return [];
  if (page.ownPage) return page.ownPage.blocks.some((block) => block.kind === "faq") ? faqs.owner : [];
  if (page.service) return page.service.faq;
  if (page.industry) return [...(faqs.groups[page.industry.group] ?? []), ...faqs.common];
  return (
    {
      "/": faqs.owner,
      "/plans": faqs.owner,
      "/calculator": faqs.calculator,
      "/contact": faqs.booking,
      "/find-your-plan": faqs.qualify,
    }[page.path] ??
    faqs.tools[page.path.split("/tools/")[1]] ??
    []
  );
}
