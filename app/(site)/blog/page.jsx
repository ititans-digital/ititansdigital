import { BlogList } from "@/components/BlogList";
import { pageMeta } from "@/lib/metadata";

export const generateMetadata = () => pageMeta("/blog");

export default function BlogPage() {
  return <BlogList />;
}
