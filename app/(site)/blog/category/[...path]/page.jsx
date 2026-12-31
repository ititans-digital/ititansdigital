import { notFound, permanentRedirect } from "next/navigation";
import { BlogList } from "@/components/BlogList";
import { categoriesOf, livePosts } from "@/lib/blog";
import { pageMeta } from "@/lib/metadata";

export const generateStaticParams = async () =>
  categoriesOf(await livePosts()).map(({ slug }) => ({ path: [slug] }));

/** WordPress had main categories in the address too, such as /blog/category/digital-marketing/seo. */
async function categoryOf(params) {
  const { path } = await params;
  const parts = path.at(-2) === "page" ? path.slice(0, -2) : path;
  const category = categoriesOf(await livePosts()).find((item) => item.slug === parts.at(-1));
  if (!category) notFound();
  if (path.length > 1) permanentRedirect(`/blog/category/${category.slug}`);
  return category;
}

export const generateMetadata = async ({ params }) =>
  pageMeta(`/blog/category/${(await categoryOf(params)).slug}`);

export default async function CategoryPage({ params }) {
  return <BlogList category={await categoryOf(params)} />;
}
