/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { SiteFrame } from "@/components/SiteFrame";
import { getContent, getCopy } from "@/lib/content";

/** Pages for ads: no menu, so visitors stay on one task. */
export default async function AdLayout({ children }) {
  const t = await getCopy("layout");
  const { design, site } = await getContent();
  return (
    <SiteFrame>
      <header style={{ padding: "8px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <img src={design.logo} alt={site.name} width={92} height={44} />
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="wrap small" style={{ paddingBlock: 28, textAlign: "center" }}>
        <Link href="/privacy">Privacy</Link>
        {" \u00a0 "}
        <Link href="/terms">Terms</Link>
        <p style={{ marginTop: 8 }}>{t.adDisclaimer}</p>
      </footer>
    </SiteFrame>
  );
}
