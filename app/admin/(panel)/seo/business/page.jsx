import { SeoSection } from "@/components/admin/SeoSection";

export default function SeoBusinessPage() {
  return (
    <SeoSection
      title="Business for Google"
      fields={["business", "websiteSchema", "breadcrumbs", "serviceSchema", "faqSchema"]}
    >
      Facts about your business and pages that search engines read behind the scenes. Phone, email and name
      come from <a href="/admin/content/site">Company details</a>. Test a page with{" "}
      <a href="https://search.google.com/test/rich-results" target="_blank" rel="noreferrer">
        Google’s rich results test
      </a>{" "}
      once the website is live.
    </SeoSection>
  );
}
