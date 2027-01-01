import "server-only";
import { headers } from "next/headers";
import { after } from "next/server";
import { queueMail, sendWaiting } from "@/lib/mail";
import { originOf } from "@/lib/payments";
import { answerNames, showCall, showEvent } from "@/lib/show";
import { labelOf } from "@/lib/words-admin";

const titles = {
  contact: (name) => `New message from ${name}`,
  order: (name, { order }) => `New order ${order} from ${name}`,
  booking: (name) => `${name} booked a call`,
  moved: (name) => `${name} moved their call`,
  cancelled: (name) => `${name} cancelled their call`,
  phone: (name) => `${name} added a phone number`,
};

const row = (name, value) => (value || value === 0 ? [`${name}: ${value}`] : []);

/**
 * Emails the team about something a visitor did. A reply to the email goes to the visitor.
 * The visitor's form is already saved, so a problem here is never shown to the visitor.
 */
export async function tellTeam(lead, event) {
  try {
    const name = event.name || lead.name;
    const subject = titles[event.type]?.(name, event) ?? `${name}: ${showEvent(event)}`;
    const answers = Object.entries(event.answers ?? {}).flatMap(([key, value]) =>
      row(answerNames[key] ?? labelOf(key), value),
    );
    const text = [
      ...row("Name", name),
      ...row("Email", lead.email),
      ...row("Phone", event.phone || lead.phone),
      ...row("Order", event.order),
      ...(event.start ? row("Call", showCall(event.start)) : []),
      ...(event.mode ? row("How", event.mode === "in-person" ? "In person" : "By phone") : []),
      ...(event.message ? ["", "Message:", event.message] : []),
      ...(answers.length ? ["", "Answers:", ...answers] : []),
      "",
      `Everything they did: ${originOf(await headers())}/admin/leads/${lead.id}`,
      `Reply to this email to answer ${name}.`,
    ].join("\n");
    const isWaiting = await queueMail({
      subject: subject.replace(/\s+/g, " ").slice(0, 200),
      text,
      replyTo: { name, address: lead.email },
    });
    if (isWaiting) after(() => sendWaiting().catch((error) => console.error("Sending email:", error.message)));
  } catch (error) {
    console.error("The team was not emailed:", error.message);
  }
}
