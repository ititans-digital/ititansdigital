import { Heading } from "@/components/Heading";
import Link from "next/link";
import { Missing } from "@/components/Missing";
import { SiteFrame } from "@/components/SiteFrame";
import { getCopy } from "@/lib/content";

export default async function NotFound() {
  const t = await getCopy("notFound");
  return (
    <SiteFrame tracked={false}>
      <main id="main" className="wrap narrow" style={{ paddingBlock: 100 }}>
        <Heading level={1} at="notFound.weCantFindThatPage">
          {t.weCantFindThatPage}
        </Heading>
        <p className="lead">{t.itMayHaveMoved}</p>
        <p className="mt-s">
          <Link href="/" className="btn">
            {t.goToTheHomepage}
          </Link>
        </p>
      </main>
      <Missing />
    </SiteFrame>
  );
}
