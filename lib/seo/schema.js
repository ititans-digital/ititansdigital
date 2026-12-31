import "server-only";
import { getContent, withCount } from "@/lib/content";
import { getPage, pageQuestions } from "@/lib/seo/pages";

const withoutEmpty = (value) =>
  Object.fromEntries(Object.entries(value).filter(([, item]) => item !== "" && item?.length !== 0));

const crumb = (position, name, item) => ({ "@type": "ListItem", position, name, item });

/** The search markup (JSON-LD) of a page, made from the page's own content. */
export async function pageSchema(path) {
  const page = await getPage(path);
  if (!page) return [];
  const { seo, site } = await getContent();
  const { business } = seo;
  const address = (to) => new URL(to, site.url).href;
  const list = [];
  const automatic = !page.own.noSchema;
  if (path === "/" && seo.websiteSchema && automatic) {
    list.push({ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: address("/") });
  }
  if (path === "/" && business.on && automatic) {
    list.push(
      withoutEmpty({
        "@context": "https://schema.org",
        "@type": business.type,
        name: site.name,
        url: site.url,
        logo: business.logo && address(business.logo),
        image: (seo.shareImage || business.logo) && address(seo.shareImage || business.logo),
        telephone: site.phone,
        email: site.email,
        address: withoutEmpty({
          "@type": "PostalAddress",
          streetAddress: business.street,
          addressLocality: business.city,
          addressRegion: business.region,
          postalCode: business.postalCode,
          addressCountry: business.country,
        }),
        areaServed: business.areaServed,
        priceRange: business.priceRange,
        description: business.description,
        openingHours: business.openingHours,
        ...(business.latitude && business.longitude
          ? {
              geo: {
                "@type": "GeoCoordinates",
                latitude: Number(business.latitude),
                longitude: Number(business.longitude),
              },
            }
          : {}),
        sameAs: business.profiles.filter(Boolean),
      }),
    );
  }
  if (automatic && seo.breadcrumbs && path !== "/" && !page.noindex) {
    const parent = {
      Service: ["Services", "/services"],
      Tool: ["Free tools", "/tools"],
      Industry: ["Industries", "/industries"],
      "Blog post": ["Blog", "/blog"],
      "Blog topic": ["Blog", "/blog"],
    }[page.type];
    list.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        crumb(1, "Home", address("/")),
        ...(parent ? [crumb(2, parent[0], address(parent[1]))] : []),
        crumb(parent ? 3 : 2, page.label, address(path)),
      ],
    });
  }
  if (automatic && seo.serviceSchema && (page.service || page.industry)) {
    list.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.service ? page.service.name : `Marketing for ${page.industry.who}`,
      description: page.description,
      url: address(path),
      provider: { "@type": business.type, name: site.name, url: site.url, telephone: site.phone },
      areaServed: business.areaServed || "US",
    });
  }
  if (automatic && page.post && !page.noindex) {
    const { title, date, modified, author } = page.post;
    const company = { "@type": "Organization", name: site.name, url: site.url };
    list.push(
      withoutEmpty({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description: page.description,
        image: page.image && address(page.image),
        datePublished: date,
        dateModified: modified,
        author: author ? { "@type": "Person", name: author } : company,
        publisher: {
          ...company,
          ...(business.logo ? { logo: { "@type": "ImageObject", url: address(business.logo) } } : {}),
        },
        mainEntityOfPage: address(path),
      }),
    );
  }
  const questions =
    automatic && seo.faqSchema && !page.noindex ? await withCount(await pageQuestions(page)) : [];
  if (questions.length) {
    list.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    });
  }
  if (page.own.schema) {
    try {
      list.push(JSON.parse(page.own.schema));
    } catch {}
  }
  return list;
}
