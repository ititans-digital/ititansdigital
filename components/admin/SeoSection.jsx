import { PageHead } from "@/components/admin/PageHead";
import { Editor } from "@/components/admin/Editor";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { defaults } from "@/lib/defaults";
import { versionOf } from "@/lib/edit";

const choices = {
  type: [
    ["ProfessionalService", "Professional service"],
    ["LocalBusiness", "Local business"],
    ["Organization", "Organization"],
  ],
  imagePreview: [
    ["", "Let Google decide"],
    ["large", "Large"],
    ["standard", "Small"],
    ["none", "No picture"],
  ],
};

/** Some of the search settings. All of them are one section, so they share a version. */
export async function SeoSection({ title, fields, children, after }) {
  await requireAdmin();
  const { seo } = await getContent();
  return (
    <>
      <PageHead title={title}>{children}</PageHead>
      <div className="narrow">
        <Editor
          key={title}
          section="seo"
          value={seo}
          original={defaults.seo}
          version={await versionOf("seo")}
          choices={choices}
          fields={fields}
        />
      </div>
      {after}
    </>
  );
}
