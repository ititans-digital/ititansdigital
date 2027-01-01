import Link from "next/link";
import { turnOffMail } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { HostingForm, MailForm } from "@/components/admin/MailForm";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { alertAddresses, hostingAddress, hostingLimit, mailWay, readMail, readOutbox } from "@/lib/mail";
import { showTime } from "@/lib/show";

export default async function EmailPage() {
  await requireAdmin();
  const [mail, { way }, { items, last, log }, addresses] = await Promise.all([
    readMail(),
    mailWay(),
    readOutbox(),
    alertAddresses(),
  ]);
  const to = addresses.join(", ");
  return (
    <>
      <PageHead
        title="Email alerts"
        tag={
          <span className={way ? "tag won" : "tag"}>{way ? "Alerts are on" : "Alerts are off"}</span>
        }
      >
        Get an email when someone sends a form, books or changes a call here, or places an order.
      </PageHead>
      {way && last?.problem && (
        <div className="problems" role="alert">
          <strong>The last email was not sent.</strong> {last.problem}{" "}
          {items.length > 0 && `${items.length} waiting. The website tries again by itself.`}
        </div>
      )}
      <section className="panel narrow">
        <h2>Where alerts go</h2>
        <p>
          <strong>{to || "Nowhere yet"}</strong>, for every form without emails of its own. Change it under{" "}
          <Link href="/admin/content/settings">Plans and offer</Link>, in “Email for alerts”.
        </p>
        <p>
          To send one form to other people, open it under <Link href="/admin/forms">Forms</Link>.
        </p>
      </section>
      {log.length > 0 && (
        <section className="panel">
          <h2>Last emails</h2>
          <p className="hint">
            “Sent” means that your {way === "mailbox" ? "mailbox" : "hosting"} took the email. If you don’t see it in
            the inbox, look in Spam.{items.length > 0 && ` ${items.length} waiting to go out.`}
          </p>
          <div className="scroll">
            <table className="rows">
              <thead>
                <tr>
                  <th scope="col">Email</th>
                  <th scope="col">What happened</th>
                  <th scope="col">To</th>
                </tr>
              </thead>
              <tbody>
                {log.map((email) => (
                  <tr key={`${email.at} ${email.subject}`}>
                    <td>
                      {email.subject}
                      <small>{showTime(email.at)}</small>
                    </td>
                    <td>
                      {email.problem ? (
                        <>
                          <span className="tag">Not sent</span>
                          <small>{email.problem}</small>
                        </>
                      ) : (
                        <span className="tag won">Sent</span>
                      )}
                    </td>
                    <td className="emails-cell">{email.to.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {way !== "mailbox" && (
        <section className="panel narrow">
          <h2>Sent by your hosting</h2>
          {way ? (
            <>
              <p>Your hosting sends the emails. You don’t need a password or a mailbox for this.</p>
              <p className="hint">
                The first ones can land in Spam. Open one there and press “Not spam”. Hostinger sends up to{" "}
                {hostingLimit.minute} emails a minute and {hostingLimit.day} a day this way. More than that wait
                here and go out later.
              </p>
              <HostingForm start={mail.sender} own={hostingAddress()} to={to} />
            </>
          ) : (
            <p>This server has no mail program, so it can’t send email by itself. Connect a mailbox below.</p>
          )}
        </section>
      )}
      <section className="panel narrow">
        <h2>{way === "hosting" ? "Or use your own mailbox" : "Connect your mailbox"}</h2>
        {way === "hosting" && (
          <p>Emails from a real mailbox are the least likely to land in Spam. You can skip this.</p>
        )}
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
            yes="Yes, disconnect"
            ask="Disconnect this mailbox and remove the password? Your hosting sends the emails then, if it can. Forms are still saved under Leads."
          >
            Disconnect
          </ActionButton>
        )}
      </section>
      <section className="panel narrow">
        <h2>Only for Google: how to get an app password</h2>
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
