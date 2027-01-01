import { WordingForm } from "@/components/admin/WordingForm";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { versionOf } from "@/lib/edit";
import { wordingList } from "@/lib/wording/list";

export default async function WordingPage({ searchParams }) {
  await requireAdmin();
  const { q } = await searchParams;
  const { wording } = await getContent();
  return (
    <>
      <PageHead title="Words in forms">
        Labels, buttons and messages inside the forms, calculators, booking calendar and phone drawings, and the
        words around the drawings on service pages. A sentence with a number or link in the middle is split into
        parts.
      </PageHead>
      <WordingForm
        list={wordingList}
        saved={wording}
        version={await versionOf("wording")}
        find={String(q ?? "")}
      />
    </>
  );
}
