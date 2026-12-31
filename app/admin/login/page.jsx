import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/Forms";
import { databaseInUse } from "@/lib/database";
import { isAdmin, passwordIsSet } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="login">
      <img src="/logo-purple.png" alt="iTitans Digital" width={116} height={56} />
      <h1>Sign in</h1>
      <p className="hint">Manage your website, leads and payments.</p>
      {(await passwordIsSet()) ? (
        <LoginForm />
      ) : (
        <p>
          {databaseInUse()
            ? "The database is connected, but it is empty. On your own computer, open Settings, then Database, and move your website to it. Then reload this page."
            : "There is no password yet. In the project folder, run npm run password, then reload this page."}
        </p>
      )}
    </main>
  );
}
