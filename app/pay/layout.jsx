/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { SiteFrame } from "@/components/SiteFrame";
import { getContent } from "@/lib/content";

/** Payment pages: no menu, and no tracking codes, because the address is private. */
export default async function PayLayout({ children }) {
  const { design, site } = await getContent();
  return (
    <SiteFrame tracked={false}>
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
      </footer>
    </SiteFrame>
  );
}
