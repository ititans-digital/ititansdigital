import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteLead } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { NoteForm, StatusPicker } from "@/components/admin/Forms";
import { Icon } from "@/components/admin/Icon";
import { PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { readLeads } from "@/lib/leads";
import { readPayments } from "@/lib/payments";
import { showCall, showEvent, showPayment, showTime, statuses } from "@/lib/show";
import { labelOf } from "@/lib/words-admin";

const answerNames = {
  trade: "Kind of business",
  jobs: "Jobs wanted a month",
  budget: "Ad budget a month ($)",
  missed: "Missed calls in 10",
  team: "Team size",
  zip: "ZIP code",
  jobValue: "Value of a job ($)",
  company: "Company",
  adSpend: "Ad spend a month ($)",
  leadsPromised: "Leads promised",
  dueToday: "Due today ($)",
  regularFee: "Regular fee ($)",
};

const Details = ({ title, values }) =>
  Object.keys(values ?? {}).length > 0 && (
    <details>
      <summary>{title}</summary>
      <dl className="facts">
        {Object.entries(values).map(([key, value]) => (
          <div key={key}>
            <dt>{answerNames[key] ?? labelOf(key)}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>
    </details>
  );

export default async function LeadPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const [{ leads, bookings }, { settings }, payments] = await Promise.all([
    readLeads(),
    getContent(),
    readPayments(),
  ]);
  const lead = leads.find((item) => item.id === id);
  if (!lead) notFound();
  const planName = (key) => settings.plans.find((plan) => plan.id === key)?.name;
  const routes = { A: "Meet in person", B: "Talk by phone", C: "Not ready yet" };
  return (
    <>
      <PageHead
        title={lead.name}
        back={["/admin/leads", "All leads"]}
        actions={
          <>
            {lead.phone && (
              <a className="button main" href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
                <Icon name="call" size={16} /> Call
              </a>
            )}
            <a className={lead.phone ? "button" : "button main"} href={`mailto:${lead.email}`}>
              <Icon name="mail" size={16} /> Email
            </a>
          </>
        }
      >
        Last step: {showEvent(lead.events.at(-1))}, {showTime(lead.updated)}
      </PageHead>
      <div className="two">
        <div>
          <section className="panel">
            <h2>What they did</h2>
            <ol className="events">
              {lead.events.toReversed().map((event, index) => (
                <li key={index}>
                  <strong>{showEvent(event)}</strong>
                  <small>{showTime(event.at)}</small>
                  {event.order && (
                    <p>
                      Order {event.order}.{" "}
                      {showPayment(payments.find((item) => item.order === event.order) ?? { tries: [] })}.{" "}
                      <Link href="/admin/payments">Payments</Link>
                    </p>
                  )}
                  {event.route && (
                    <p>
                      {routes[event.route]}
                      {planName(event.plan) && `. Plan that fits: ${planName(event.plan)}`}
                    </p>
                  )}
                  {event.message && <p className="message">{event.message}</p>}
                  {event.name && event.name !== lead.name && (
                    <p className="hint">Gave the name “{event.name}”.</p>
                  )}
                  {event.phone && event.phone !== lead.phone && (
                    <p className="hint">Gave the phone number {event.phone}.</p>
                  )}
                  <Details title="Answers" values={event.answers} />
                  {event.agreement && (
                    <details>
                      <summary>Agreement they accepted</summary>
                      <p className="message">{event.agreement}</p>
                    </details>
                  )}
                  <Details title="Where they came from" values={event.source} />
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside>
          <section className="panel">
            <h2>Status</h2>
            <StatusPicker id={id} status={lead.status} statuses={statuses} />
            <p className="hint">Change it as you go, so you always know who to call next.</p>
          </section>
          <section className="panel">
            <h2>Contact</h2>
            <p>
              <a href={`mailto:${lead.email}`}>{lead.email}</a>
            </p>
            {lead.phone && (
              <p>
                <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>
              </p>
            )}
            <p className="hint">
              {lead.textConsent
                ? `Agreed to texts on ${showTime(lead.textConsent)}.`
                : "Has not agreed to texts. Don’t send marketing texts."}
            </p>
            {bookings
              .filter((item) => item.lead === id)
              .map((item) => (
                <p key={item.id}>
                  {item.cancelled ? "Cancelled call: " : "Call: "}
                  {showCall(item.start)}, {item.mode === "in-person" ? "in person" : "by phone"}
                </p>
              ))}
          </section>
          <section className="panel">
            <h2>Notes</h2>
            <NoteForm id={id} />
            {lead.notes.map((note) => (
              <div key={note.at} className="note">
                <p className="message">{note.text}</p>
                <small>{showTime(note.at)}</small>
              </div>
            ))}
          </section>
          <ActionButton
            action={deleteLead}
            values={[id]}
            go="/admin/leads"
            className="danger"
            yes="Yes, delete it"
            ask={`Delete ${lead.name} with all notes and bookings? This can’t be undone.`}
          >
            Delete this lead
          </ActionButton>
        </aside>
      </div>
    </>
  );
}
