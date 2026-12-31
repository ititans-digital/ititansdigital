import { RestoreForm } from "@/components/admin/RestoreForm";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { readSaved } from "@/lib/content";

export default async function BackupPage() {
  await requireAdmin();
  const saved = await readSaved();
  const count = Object.keys(saved.sections).length + Object.keys(saved.pages).length;
  return (
    <>
      <PageHead title="Backup">Keep a copy of the website, or put an earlier copy back.</PageHead>
      <div className="columns">
        <section className="panel">
          <h2>Download</h2>
          <p>
            One file with everything you changed on the website: text, prices, pages, design and search
            settings. It has {count} {count === 1 ? "part" : "parts"} now.
          </p>
          <p className="row">
            <a className="button main" href="/admin/export/website.json" download>
              Download the website
            </a>
            <a className="button" href="/admin/export/leads.csv" download>
              Download the leads
            </a>
          </p>
          <p className="hint">
            Blog posts, pictures, videos, payments and the CRM and Google keys are not in these files. They
            are in the data folder on your server: copy that folder to keep everything.
          </p>
        </section>
        <section className="panel">
          <h2>Restore</h2>
          <p>
            The website goes back to how it was in the file. Leads, bookings and payments stay as they are.
          </p>
          <RestoreForm />
        </section>
      </div>
    </>
  );
}
