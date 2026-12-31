import Link from "next/link";
import { Bar } from "@/components/Bar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteFrame } from "@/components/SiteFrame";
import { getContent, getCopy } from "@/lib/content";
import { activeOffer, longDate } from "@/lib/pricing";
import { fill } from "@/lib/text";

export default async function SiteLayout({ children }) {
  const t = await getCopy("layout");
  const { settings } = await getContent();
  const offer = activeOffer(settings);
  return (
    <SiteFrame>
      {offer && (
        <p className="offer">
          <Link href="/plans">{offer.name}</Link>
          {` ${fill(t.offerLine, { months: offer.months, date: longDate(offer.end) })}`}
        </p>
      )}
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Bar />
    </SiteFrame>
  );
}
