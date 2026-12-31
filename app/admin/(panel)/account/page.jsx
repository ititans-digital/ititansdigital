import { PasswordForm } from "@/components/admin/Forms";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";

export default async function AccountPage() {
  await requireAdmin();
  return (
    <>
      <PageHead title="Password">Use at least 12 letters or numbers that you use nowhere else.</PageHead>
      <section className="panel narrow">
        <PasswordForm />
      </section>
      <p className="hint">
        Forgot it? In the project folder, run <code>npm run password</code> to get a new one.
      </p>
    </>
  );
}
