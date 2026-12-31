import "server-only";
import { categoriesOf, livePosts, postPath } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { fill } from "@/lib/text";

/** Pages with their own file: address, name, default title and description, and the text they use. */
const mainPages = [
  ["/", "Home", "", "", "copy.home"],
  [
    "/services",
    "Services",
    "Services",
    "You grow, we grow. Every service we offer and every platform we use: Google, Apple Maps, Bing, Facebook, Instagram, Reddit, X, AI search, your website and your phone.",
    "copy.services",
  ],
  [
    "/results",
    "Results",
    "Client results",
    "Business owners talk about working with iTitans Digital, and how we count results.",
    "copy.results",
  ],
  [
    "/plans",
    "Plans",
    "Plans and lead promise",
    "Four monthly plans with a lead promise: your leads in 100 days, or we work free until you get them. Compare every feature.",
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
    "/qualify",
    "Check if you qualify",
    "Check if you qualify",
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
  ["/privacy", "Privacy policy", "Privacy policy", "", "copy.privacy"],
  ["/terms", "Terms", "Terms", "", "copy.terms"],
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
      title: fill(seo.patterns.serviceTitle, item),
      description: fill(seo.patterns.serviceDescription, item),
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
      title: fill(seo.patterns.industryTitle, { ...item, name: item.nav }),
      description: fill(seo.patterns.industryDescription, { ...item, name: item.nav, heading: item.h1 }),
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
      "/qualify": faqs.qualify,
    }[page.path] ?? []
  );
}
