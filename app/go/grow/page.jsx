import { pageMeta } from "@/lib/metadata";
import { getContent } from "@/lib/content";
import { Grow } from "@/components/Grow";
export const generateMetadata = () => pageMeta("/go/grow");
export default async function GrowAdPage() {
  const { settings } = await getContent();
  return (
    <section className="ice" style={{ padding: "18px 0 48px", minHeight: 640 }}>
      <div className="wrap">
        <Grow settings={settings} />
      </div>
    </section>
  );
}
