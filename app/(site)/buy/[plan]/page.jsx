import { pageMeta } from "@/lib/metadata";
import { getContent } from "@/lib/content";
import { paysOnline } from "@/lib/crm";
import { Buy } from "@/components/Buy";
export async function generateMetadata({ params }) {
  const { plan } = await params;
  return pageMeta(`/buy/${plan}`);
}
export const dynamicParams = false;
export const generateStaticParams = async () => {
  const { settings } = await getContent();
  return settings.plans.map(({ id }) => ({ plan: id }));
};
export default async function BuyPage({ params }) {
  const { settings } = await getContent();
  const { plan } = await params;
  return (
    <section className="ice" style={{ paddingBlock: "clamp(24px,4vw,56px)", minHeight: 640 }}>
      <div className="wrap">
        <Buy settings={settings} start={plan} live={await paysOnline()} />
      </div>
    </section>
  );
}
