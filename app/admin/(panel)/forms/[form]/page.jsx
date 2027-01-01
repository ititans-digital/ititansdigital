import Link from "next/link";
import { notFound } from "next/navigation";
import { FormSettings } from "@/components/admin/FormSettings";
import { PageHead } from "@/components/admin/PageHead";
import { WithPreview } from "@/components/admin/WithPreview";
import { WordingForm } from "@/components/admin/WordingForm";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { defaults } from "@/lib/defaults";
import { versionOf } from "@/lib/edit";
import { formFacts } from "@/lib/forms";
import { alertAddresses } from "@/lib/mail";
import { wordingList } from "@/lib/wording/list";

export default async function FormPage({ params, searchParams }) {
  await requireAdmin();
  const [{ form: id }, { tab }] = await Promise.all([params, searchParams]);
  if (!Object.hasOwn(formFacts, id)) notFound();
  const { where, view, words, always } = formFacts[id];
  const list = wordingList.filter(([name]) => name === words);
  const isWords = tab === "words" && list.length > 0;
  const [{ forms, settings, wording }, usual, forForm, forSettings, forWording] = await Promise.all([
    getContent(),
    alertAddresses(),
    versionOf(`form.${id}`),
    versionOf("settings"),
    versionOf("wording"),
  ]);
  const address = `/admin/forms/${id}`;
  return (
    <>
      <PageHead title={forms[id].name} back={["/admin/forms", "All forms"]}>
        {where}.
      </PageHead>
      <nav className="tabs" aria-label="This form" hidden={!list.length}>
        <Link href={address} prefetch={false} aria-current={isWords ? undefined : "page"}>
          Settings
        </Link>
        <Link href={`${address}?tab=words`} prefetch={false} aria-current={isWords ? "page" : undefined}>
          Questions and other words
        </Link>
      </nav>
      <WithPreview src={view}>
        {isWords ? (
          <>
            <p className="hint">
              {words === "Free tools" && "The three free tools share this list. "}
              Some words, such as “Back”, are used in several forms and change everywhere. If one is missing
              here, look under <Link href="/admin/wording">Words in forms</Link>.
            </p>
            <WordingForm
              list={list}
              saved={wording}
              version={forWording}
              find=""
            />
          </>
        ) : (
          <FormSettings
            id={id}
            start={forms[id]}
            original={defaults[`form.${id}`]}
            always={always}
            usual={usual}
            versions={{ form: forForm, settings: forSettings }}
            booking={id === "booking" ? settings.booking : undefined}
            usualCalendly={defaults.settings.booking.calendly}
            view={view}
          />
        )}
      </WithPreview>
    </>
  );
}
