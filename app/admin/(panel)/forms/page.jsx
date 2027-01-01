import Link from "next/link";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { formFacts } from "@/lib/forms";
import { alertAddresses, mailWay } from "@/lib/mail";

export default async function FormsPage() {
  await requireAdmin();
  const [{ forms, settings }, usual, { way }] = await Promise.all([getContent(), alertAddresses(), mailWay()]);
  const all = Object.entries(formFacts);
  const parts = [...new Set(all.map(([, { part }]) => part))];
  return (
    <>
      <PageHead title="Forms">
        Every form, calculator and booking calendar of the website. Open one to change its fields, its format and
        who gets its emails.
      </PageHead>
      {!way && (
        <div className="problems" role="status">
          <strong>No emails go out yet.</strong> Everything people send is saved under Leads.{" "}
          <Link href="/admin/email">Connect your mailbox</Link> to get emails too.
        </div>
      )}
      {parts.map((part) => (
        <section key={part} className="list-part">
          <h2>{part}</h2>
          <div className="scroll">
            <table className="rows">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Emails go to</th>
                </tr>
              </thead>
              <tbody>
                {all.filter(([, facts]) => facts.part === part).map(([id, { where }]) => {
                  const { name, alerts, emails } = forms[id];
                  const [first, ...more] = emails.length ? emails : usual;
                  return (
                    <tr key={id}>
                      <td className="wide-cell">
                        <Link className="whole" prefetch={false} href={`/admin/forms/${id}`}>
                          {name}
                        </Link>
                        <small>
                          {where}
                          {id === "booking" &&
                            (settings.booking.calendly ? ". Uses Calendly" : ". Uses the website’s own calendar")}
                        </small>
                      </td>
                      <td className="emails-cell">
                        {alerts ? (
                          <>
                            {first}
                            {more.length > 0 && <small>and {more.length} more</small>}
                          </>
                        ) : (
                          <span className="tag">Emails off</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}
