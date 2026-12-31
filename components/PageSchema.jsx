import { pageSchema } from "@/lib/seo/schema";

/** Search markup for a page. `<` is escaped so saved text can never close the script. */
export const PageSchema = async ({ path }) =>
  (await pageSchema(path)).map((item, index) => (
    <script
      key={index}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
    />
  ));
