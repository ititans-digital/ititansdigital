import "server-only";
import { headers } from "next/headers";
import { getContent } from "@/lib/content";
import { queueMail, sendWaiting } from "@/lib/mail";
import { originOf } from "@/lib/payments";
import { answerNames, showCall, showEvent } from "@/lib/show";
import { fill } from "@/lib/text";
import { labelOf } from "@/lib/words-admin";

/** What people do after a form. The form itself has its subject under Forms in the dashboard. */
const titles = {
  moved: (name) => `${name} moved their call`,
  cancelled: (name) => `${name} cancelled their call`,
  phone: (name) => `${name} added a phone number`,
  notify: (name) => `${name} asked to stay on the list`,
};

/** The visitor waits this long at most. A slower email still goes out, or is tried again later. */
const longest = 5000;

const row = (name, value) => (value || value === 0 ? [`${name}: ${value}`] : []);

/**
 * Emails the people of a form about something a visitor did. A reply to the email goes to the visitor.
 * Calendly doesn't tell us who booked, so there `lead` can be missing.
 * The visitor's form is already saved, so a problem here is never shown to the visitor.
 */
export async function tellTeam(lead, event) {
  try {
    const form = (await getContent()).forms[event.form];
    if (form && !form.alerts) return;
    const name = event.name || lead?.name || "Someone";
    const subject =
      titles[event.type]?.(name) ??
      (form ? fill(form.subject, { name, form: form.name, order: event.order ?? "" }) : showEvent(event));
    const answers = [
      ...Object.entries(event.answers ?? {}).map(([key, value]) => [answerNames[key] ?? labelOf(key), value]),
      ...(event.extra ?? []),
    ].flatMap(([label, value]) => row(label, value));
    const text = [
      ...row("Form", form?.name),
      ...row("Name", name),
      ...row("Email", lead?.email),
      ...row("Phone", event.phone || lead?.phone),
      ...row("Order", event.order),
      ...(event.start ? row("Call", showCall(event.start)) : []),
      ...(event.mode ? row("How", event.mode === "in-person" ? "In person" : "By phone") : []),
      ...(event.message ? ["", "Message:", event.message] : []),
      ...(answers.length ? ["", "Answers:", ...answers] : []),
      "",
      ...(event.type === "calendly" ? ["Booked on Calendly. The time and their details are there."] : []),
      ...(lead
        ? [
            `Everything they did: ${originOf(await headers())}/admin/leads/${lead.id}`,
            `Reply to this email to answer ${name}.`,
          ]
        : []),
    ].join("\n");
    const isWaiting = await queueMail({
      subject: subject.replace(/\s+/g, " ").slice(0, 200),
      text,
      form: event.form,
      ...(lead ? { replyTo: { name, address: lead.email } } : {}),
    });
    if (!isWaiting) return;
    // Sent before the visitor gets an answer: hosting can stop work that goes on after it.
    const sending = sendWaiting().catch((error) => console.error("Sending email:", error.message));
    await Promise.race([sending, new Promise((done) => setTimeout(done, longest))]);
  } catch (error) {
    console.error("The team was not emailed:", error.message);
  }
}
