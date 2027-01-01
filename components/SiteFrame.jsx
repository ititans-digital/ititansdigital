/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { SiteData } from "@/components/SiteData";
import { Tracking } from "@/components/Tracking";
import { Visit } from "@/components/Visit";
import { getContent } from "@/lib/content";
import { designCss } from "@/lib/design";
import { publicForms } from "@/lib/forms";

/**
 * Around every public page: the preview note, shared details and visit counting.
 * The "not found" page is part of every page, the dashboard too, so it goes without tracking codes.
 */
export async function SiteFrame({ children, tracked = true }) {
  const { design, notice, site, navigation, planFeatures, seo, wording, forms } = await getContent();
  const css = designCss(design);
  return (
    <SiteData
      value={{
        site,
        navigation: { mainButton: navigation.mainButton },
        planFeatures,
        wording,
        forms: publicForms(forms),
      }}
    >
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <a className="skip" href="#main">
        Skip to content
      </a>
      {notice.on && (
        <p
          style={{
            background: "#fff3d6",
            color: "#03031c",
            textAlign: "center",
            padding: "8px 16px",
            fontSize: 15,
          }}
        >
          {notice.text} Ad pages: <Link href="/go/reviews">reviews</Link>,{" "}
          <Link href="/go/calculator">calculator</Link>, <Link href="/go/case-studies">case studies</Link>,{" "}
          <Link href="/go/grow">calculator for messages</Link>.
        </p>
      )}
      {children}
      <Visit />
      {tracked && (
        <Tracking analytics={seo.googleAnalytics} tagManager={seo.tagManager} pixel={seo.metaPixel} />
      )}
    </SiteData>
  );
}
