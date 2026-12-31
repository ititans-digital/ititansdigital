import "server-only";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { getPage } from "@/lib/seo/pages";

/** What the sharing picture of the website says. */
const shareAlt = "iTitans Digital. We promise you new calls. If we don’t deliver, we work for you free.";

/** Settings shared by every page. */
export async function baseMeta() {
  const { design, seo, site } = await getContent();
  return {
    metadataBase: new URL(site.url),
    title: site.name,
    description: seo.description,
    icons: { icon: design.icon, apple: design.appleIcon },
  };
}

/** Title, description, robots, canonical address and sharing card of one page. */
export async function pageMeta(path) {
  const [page, { seo, site }] = await Promise.all([getPage(path), getContent()]);
  if (!page) notFound();
  const { own, title, description, image } = page;
  const noindex = page.noindex || !seo.indexable;
  const { snippets } = seo;
  const limits = {
    ...(own.nosnippet ? { nosnippet: true } : {}),
    ...(snippets.noArchive ? { noarchive: true } : {}),
    ...(snippets.maxSnippet >= 0 ? { "max-snippet": snippets.maxSnippet } : {}),
    ...(snippets.maxVideo >= 0 ? { "max-video-preview": snippets.maxVideo } : {}),
    ...(snippets.imagePreview ? { "max-image-preview": snippets.imagePreview } : {}),
  };
  const share = { title: own.shareTitle || title, description: own.shareDescription || description };
  const ownPicture = image === "/share.png" ? { width: 1200, height: 630, alt: shareAlt } : {};
  const images = image ? { images: [{ url: image, ...ownPicture }] } : {};
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: page.canonical },
    ...(noindex || page.nofollow || Object.keys(limits).length
      ? { robots: { index: !noindex, follow: !page.nofollow, ...limits } }
      : {}),
    ...(seo.metaTags.length ? { other: Object.fromEntries(seo.metaTags) } : {}),
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: "en_US",
      url: page.canonical,
      ...share,
      ...images,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      ...(seo.xHandle ? { site: seo.xHandle } : {}),
      ...share,
      ...images,
    },
    ...(seo.googleVerification || seo.bingVerification
      ? {
          verification: {
            ...(seo.googleVerification ? { google: seo.googleVerification } : {}),
            ...(seo.bingVerification ? { other: { "msvalidate.01": seo.bingVerification } } : {}),
          },
        }
      : {}),
  };
}
