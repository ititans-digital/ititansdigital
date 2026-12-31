import { Heading } from "@/components/Heading";
import { pageMeta } from "@/lib/metadata";
import { getContent, getCopy } from "@/lib/content";
import { OneStory } from "@/components/Story";
import { Value } from "@/components/Value";
export const generateMetadata = () => pageMeta("/go/calculator");
export default async function CalculatorAdPage() {
  const t = await getCopy("adCalculator");
  const { settings } = await getContent();
  return (
    <>
      <section className="ice" style={{ padding: "20px 0 48px" }}>
        <div className="wrap">
          <Heading
            level={1}
            at="adCalculator.youCouldTakeOnMore"
            style={{
              fontSize: "clamp(30px,4.6vw,48px)",
              textAlign: "center",
              maxWidth: 760,
              margin: "0 auto 20px",
            }}
          >
            {t.youCouldTakeOnMore}
          </Heading>
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <Value settings={settings} />
          </div>
        </div>
      </section>
      <OneStory at="adCalculator.fromAnOwnerLikeYou" title={t.fromAnOwnerLikeYou} />
    </>
  );
}
