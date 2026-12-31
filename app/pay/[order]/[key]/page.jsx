/** @jsxImportSource @/lib/wording */
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { NextSteps } from "@/components/Buy";
import { Calendar } from "@/components/Calendar";
import { PayButton } from "@/components/PayButton";
import { getContent } from "@/lib/content";
import { paysOnline } from "@/lib/crm";
import { tooMany } from "@/lib/limit";
import { checkPayment, findPayment, isPaid } from "@/lib/payments";

export const dynamic = "force-dynamic";
export const metadata = {
  title: { absolute: "Your order | iTitans Digital" },
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const dollars = (cents) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export default async function PayPage({ params }) {
  const { order, key } = await params;
  if (tooMany(await headers(), "pay-page", 60)) return <p className="wrap">Please wait a few minutes.</p>;
  const found = await findPayment(order, key);
  if (!found) notFound();
  const [on, { site }, { record, problem }] = await Promise.all([
    paysOnline(),
    getContent(),
    checkPayment(found),
  ]);
  const paid = isPaid(record);
  const { status } = record.payment ?? {};
  const isOver = ["wrong", "refunded"].includes(status);
  const call = (
    <a href={site.phoneHref}>
      <strong>{site.phone}</strong>
    </a>
  );
  return (
    <section className="ice" style={{ paddingBlock: "clamp(24px,4vw,56px)", minHeight: 480 }}>
      <div className="wrap">
        <div className="narrow" style={{ marginInline: "auto" }}>
          <div className="card">
            <h1 style={{ fontSize: "clamp(34px,5vw,52px)" }}>
              {paid
                ? "You’re paid. Thank you."
                : status === "refunded"
                  ? "This order was refunded"
                  : "Finish your payment"}
            </h1>
            <p className="lead">
              {paid
                ? `We received ${dollars(record.amount)} for the ${record.planName} plan.`
                : `${dollars(record.amount)} starts your ${record.planName} plan.`}
            </p>
            <p className="small">
              Order number {record.order}, {record.company}
            </p>
            {paid ? (
              <>
                <h2 style={{ fontSize: 28, marginTop: 28 }}>What happens next</h2>
                <NextSteps />
              </>
            ) : !on || isOver ? (
              <p style={{ marginTop: 20 }}>You can’t pay on this page right now. Please call us at {call}.</p>
            ) : (
              <>
                {problem ? (
                  <p className="error" role="alert">
                    We couldn’t check your payment. If you just paid, wait a minute and reload this page.
                  </p>
                ) : (
                  status === "pending" && (
                    <p role="status">
                      Waiting for your payment. Just paid? It can take a minute to show here. Reload this page
                      before you pay again.
                    </p>
                  )
                )}
                <PayButton order={record.order} payKey={record.key}>
                  Pay {dollars(record.amount)}
                </PayButton>
                <p className="small" style={{ marginTop: 12 }}>
                  You pay on our secure payment page. This website never sees your card number. Questions?
                  Call {call}.
                </p>
              </>
            )}
          </div>
          {paid && (
            <div className="card" style={{ marginTop: 20 }}>
              <h2 style={{ fontSize: 28 }}>Your kickoff call</h2>
              <p style={{ margin: "6px 0 18px" }}>It gets you live faster.</p>
              <Calendar token={record.token} plan={record.plan} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
