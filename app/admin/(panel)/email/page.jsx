import Link from "next/link";
import { turnOffMail } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { MailForm } from "@/components/admin/MailForm";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { alertAddresses, readMail, readOutbox } from "@/lib/mail";
import { showTime } from "@/lib/show";

export default async function EmailPage() {
  await requireAdmin();
  const [mail, { items, last }, addresses] = await Promise.all([readMail(), readOutbox(), alertAddresses()]);
  const to = addresses.join(", ");
  return (
    <>
      <PageHead
        title="Email alerts"
        tag={
          <span className={mail.on ? "tag won" : "tag"}>{mail.on ? "Alerts are on" : "Alerts are off"}</span>
        }
      >
        Get an email when someone sends a form, books or changes a call here, or places an order.
      </PageHead>
      {mail.on && last?.problem && (
        <div className="problems" role="alert">
          <strong>The last email was not sent.</strong> {last.problem}{" "}
          {items.length > 0 && `${items.length} waiting. The website tries again by itself.`}
        </div>
      )}
      <section className="panel narrow">
        <h2>Where alerts go</h2>
        <p>
          <strong>{to || "Nowhere yet"}</strong>. Change it under{" "}
          <Link href="/admin/content/settings">Plans and offer</Link>, in “Email for alerts”.
        </p>
        {mail.on && last && !last.problem && <p className="hint">Last email sent {showTime(last.at)}.</p>}
      </section>
      <section className="panel narrow">
        <h2>Connect your mailbox</h2>
        {/* The password itself never goes to the browser. */}
        <MailForm
          start={{ user: mail.user, host: mail.host, port: String(mail.port) }}
          hasPassword={!!mail.password}
          to={to}
        />
        {mail.on && (
          <ActionButton
            action={turnOffMail}
            className="danger"
            yes="Yes, turn off"
            ask="Turn off email alerts and remove the password? Forms are still saved under Leads."
          >
            Turn off
          </ActionButton>
        )}
      </section>
      <section className="panel narrow">
        <h2>How to get an app password</h2>
        <ol>
          <li>Sign in to Google with the email address that sends the alerts.</li>
          <li>Turn on 2-Step Verification for it, if it is off.</li>
          <li>
            Open{" "}
            <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noopener noreferrer">
              myaccount.google.com/apppasswords
            </a>
            , type a name such as “Website” and press Create.
          </li>
          <li>Copy the 16 letters and paste them above.</li>
        </ol>
        <p className="hint">
          If Google says app passwords aren’t available, the administrator of your Google Workspace has to allow
          them.
        </p>
      </section>
    </>
  );
}
