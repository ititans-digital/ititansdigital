import { notFound, permanentRedirect } from "next/navigation";
import { BlogList } from "@/components/BlogList";
import { livePosts, perPage } from "@/lib/blog";
import { pageMeta } from "@/lib/metadata";

const pagesOf = (posts) => Math.ceil(posts.length / perPage);

export const generateStaticParams = async () =>
  Array.from({ length: Math.max(0, pagesOf(await livePosts()) - 1) }, (_, index) => ({
    page: `${index + 2}`,
  }));

async function numberOf(params) {
  const { page } = await params;
  if (page === "1") permanentRedirect("/blog");
  if (!/^[1-9]\d{0,3}$/.test(page) || Number(page) > pagesOf(await livePosts())) notFound();
  return Number(page);
}

export async function generateMetadata({ params }) {
  const page = await numberOf(params);
  const meta = await pageMeta("/blog");
  const title = `${meta.title.absolute}, page ${page}`;
  const url = `/blog/page/${page}`;
  return {
    ...meta,
    title: { absolute: title },
    alternates: { canonical: url },
    openGraph: { ...meta.openGraph, title, url },
    twitter: { ...meta.twitter, title },
  };
}

export default async function BlogNextPage({ params }) {
  return <BlogList page={await numberOf(params)} />;
}
