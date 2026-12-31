import { headers } from "next/headers";
import Link from "next/link";
import { checkPayments, removeCrmKey } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { CopyButton, CrmForm } from "@/components/admin/PayForms";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { readCrm } from "@/lib/crm";
import { isPaid, originOf, pagePath, readPayments } from "@/lib/payments";
import { showPayment, showTime } from "@/lib/show";

const dollars = (cents) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export default async function PaymentsPage() {
  await requireAdmin();
  const [orders, crm, origin] = await Promise.all([readPayments(), readCrm(), headers().then(originOf)]);
  const paid = orders.filter(isPaid);
  return (
    <>
      <PageHead
        title="Payments"
        tag={
          <span className={crm.on ? "tag won" : "tag"}>
            {crm.on ? "Online payments are on" : "Online payments are off"}
          </span>
        }
        actions={
          crm.key &&
          orders.length > 0 && <ActionButton action={checkPayments}>Check with the CRM</ActionButton>
        }
      >
        {orders.length
          ? `${paid.length} paid online, ${dollars(paid.reduce((sum, item) => sum + item.amount, 0))} in total.`
          : "Customers pay the first payment of an order on the iTitans payment page."}
      </PageHead>
      {!orders.length && (
        <Empty icon="card" title="No orders yet">
          Every order from the website shows here, with its own payment page.
        </Empty>
      )}
      {orders.length > 0 && (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Company</th>
                <th scope="col">First payment</th>
                <th scope="col">Status</th>
                <th scope="col">When (Central)</th>
                <th scope="col">Payment page</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 200).map((record) => (
                <tr key={record.order}>
                  <td style={{ whiteSpace: "nowrap" }}>{record.order}</td>
                  <td>
                    <Link prefetch={false} href={`/admin/leads/${record.lead}`}>
                      {record.company}
                    </Link>
                  </td>
                  <td>
                    {dollars(record.amount)}
                    <small>{record.planName}</small>
                  </td>
                  <td>
                    {showPayment(record)}
                    {record.problem && <p className="hint">{record.problem}</p>}
                  </td>
                  <td>{showTime(record.created)}</td>
                  <td>
                    <CopyButton text={origin + pagePath(record)}>Copy link</CopyButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <section className="panel">
        <h2>Connect your CRM</h2>
        {/* Only the end of the key goes to the browser. The key itself stays on the server. */}
        <CrmForm on={crm.on} ending={crm.key.slice(-4)} fromServer={crm.fromServer} />
        {crm.key && !crm.fromServer && (
          <ActionButton
            action={removeCrmKey}
            className="danger"
            yes="Yes, remove it"
            ask="Remove the API key and stop online payments? Orders stay."
          >
            Remove the key
          </ActionButton>
        )}
      </section>
      <section className="panel">
        <h2>Good to know</h2>
        <ul>
          <li>
            <strong>The lead shows in the CRM once the customer has paid</strong>, in the column “Leads from
            the website”. Orders without a payment only show here and under Leads.
          </li>
          <li>
            <strong>Tell iTitans this website’s domain.</strong> The CRM only sends customers back to that
            domain, and only to an address with https. So payments work on the live website, not on this
            computer.
          </li>
          <li>
            Only the first payment is taken here. Set up the monthly payments yourself, as the customer agreed
            to.
          </li>
          <li>
            Customers who close the page can pay later: copy their payment link and email it. The website
            doesn’t send emails.
          </li>
          <li>
            The website asks the CRM about open payments by itself: every 10 minutes on the first day, then
            once a day. Refunds are made by iTitans, and show here within a day.
          </li>
        </ul>
      </section>
    </>
  );
}
