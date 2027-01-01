import "server-only";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { getContent } from "@/lib/content";
import { isLocal } from "@/lib/database";
import { readJson, updateJson } from "@/lib/store";

/**
 * Sends email to the team through the company's own mailbox. Every email is saved first and taken off the list
 * only after the mail server accepted it, so a short break in the connection never loses one.
 * The password stays on the server and is never sent to a browser.
 */
const nothing = { on: false, host: "smtp.gmail.com", port: 465, user: "", password: "" };
const empty = { items: [], last: null };
const minute = 60 * 1000;
/** How long to wait after each failed try. After the last one the email is given up: the lead is still saved. */
const waits = [2, 10, 60, 360, 1440, 1440].map((minutes) => minutes * minute);
const mostWaiting = 500;

export const isEmail = (text) => /^[^\s<>()[\]\\,;:"@]+@[^\s<>()[\]\\,;:"@]+\.[^\s<>()[\]\\,;:"@]+$/.test(text);
export const emailsIn = (text) => text.split(/[\s,;]+/).filter(isEmail);

export const readMail = async () => ({ ...nothing, ...(await readJson("mail")) });
export const changeMail = (change) => updateJson("mail", nothing, (data) => ({ ...nothing, ...data, ...change }));
export const readOutbox = () => readJson("outbox", empty);

/** Who gets the alerts: "Email for alerts" in the dashboard, or else the email address of the company. */
export async function alertAddresses() {
  const { settings, site } = await getContent();
  const list = emailsIn(settings.alertEmail);
  return list.length ? list : emailsIn(site.email);
}

/** What went wrong, in plain words. */
function mailProblem(error, { host }) {
  const details = String(error?.response ?? error?.message ?? "").slice(0, 200);
  if (error?.code === "EAUTH")
    return /gmail|google/.test(host)
      ? "Google didn’t accept this email address and app password. Use an app password, not the normal password."
      : `The mail server didn’t accept this email address and password. It says: ${details}`;
  if (error?.code === "EDNS" || error?.code === "ENOTFOUND") return `There is no mail server called ${host}.`;
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "ECONNREFUSED", "ETLS"].includes(error?.code))
    return `The mail server ${host} doesn’t answer, or your hosting blocks it. It says: ${details}`;
  return `The email was refused. It says: ${details}`;
}

/** Sends one email now. Gives {} or { problem }, and never throws. */
export async function sendNow(settings, { subject, text, replyTo }) {
  const { host, port, user, password } = settings;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    // The password never goes over the internet without encryption.
    requireTLS: !isLocal(host),
    auth: { user, pass: password },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000,
  });
  try {
    const { site } = await getContent();
    await transport.sendMail({
      from: { name: `${site.name} website`, address: user },
      to: await alertAddresses(),
      ...(replyTo && isEmail(replyTo.address) ? { replyTo } : {}),
      subject,
      text,
    });
    return {};
  } catch (error) {
    return { problem: mailProblem(error, settings) };
  } finally {
    transport.close();
  }
}

/** Puts an email on the list. Nothing is kept while email is off. */
export async function queueMail(mail) {
  if (!(await readMail()).on) return false;
  const item = { id: randomUUID(), at: new Date().toISOString(), tries: 0, next: 0, ...mail };
  await updateJson("outbox", empty, (data) => ({ ...data, items: [...data.items, item].slice(-mostWaiting) }));
  return true;
}

/** Sends everything that is due. Taking an email first moves its next try, so two servers never send it twice. */
export async function sendWaiting() {
  const settings = await readMail();
  if (!settings.on) return;
  for (;;) {
    let item;
    await updateJson("outbox", empty, (data) => {
      item = data.items.find((entry) => entry.next <= Date.now());
      if (!item) return;
      item.next = Date.now() + waits[Math.min(item.tries, waits.length - 1)];
      item.tries++;
      return data;
    });
    if (!item) return;
    const { problem = "" } = await sendNow(settings, item);
    await updateJson("outbox", empty, (data) => ({
      items: data.items.filter(({ id }) => id !== item.id || (problem && item.tries < waits.length)),
      last: { at: new Date().toISOString(), problem },
    }));
    if (problem) {
      console.error(`Email: ${problem}`);
      // The others would fail too. They go out at the next try.
      return;
    }
  }
}

/** After the settings were changed, everything that waits may go right away. */
export const retryAll = () =>
  updateJson("outbox", empty, (data) =>
    data.items.length ? { ...data, items: data.items.map((item) => ({ ...item, next: 0 })) } : undefined,
  );

/** Runs for as long as the website runs. */
export function watchMail() {
  clearInterval(globalThis.__mailing);
  globalThis.__mailing = setInterval(
    () => sendWaiting().catch((error) => console.error("Sending email:", error.message)),
    Number(process.env.MAIL_CHECK_MS) || 2 * minute,
  );
  globalThis.__mailing.unref();
}
