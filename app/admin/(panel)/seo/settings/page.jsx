import { SeoSection } from "@/components/admin/SeoSection";

export default function SeoSettingsPage() {
  return (
    <SeoSection
      title="Search settings"
      fields={["indexable", "titleEnding", "description", "shareImage", "xHandle", "patterns", "snippets"]}
    >
      For the whole website. A page with its own title or description keeps it.
    </SeoSection>
  );
}
