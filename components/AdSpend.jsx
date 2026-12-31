import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
export const AdSpend = async () => {
  const t = await getCopy("adSpend");
  return (
    <section className="band ink">
      <div className="wrap">
        <Heading level={2} at="adSpend.inAdSpendManaged">
          <span className="big">$100M+</span>
          <span>{t.inAdSpendManaged}</span>
        </Heading>
        <p className="lead">{t.businessOwnersHaveTrustedUs}</p>
      </div>
    </section>
  );
};
