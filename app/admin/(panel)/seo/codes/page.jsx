import { SeoSection } from "@/components/admin/SeoSection";

export default function SeoCodesPage() {
  return (
    <SeoSection
      title="Codes and tracking"
      fields={[
        "googleVerification",
        "bingVerification",
        "metaTags",
        "googleAnalytics",
        "tagManager",
        "metaPixel",
      ]}
    >
      Prove you own the website and measure visits. Tracking starts on every page as soon as you save.
    </SeoSection>
  );
}
