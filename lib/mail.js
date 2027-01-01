import "server-only";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { access, constants } from "node:fs/promises";
import { hostname, userInfo } from "node:os";
import nodemailer from "nodemailer";
import { getContent } from "@/lib/content";
import { isLocal } from "@/lib/database";
import { isEmail } from "@/lib/forms";
import { readJson, updateJson } from "@/lib/store";

/**
 * Sends email to the team through the company's own mailbox, or else through the mail program of the hosting,
 * which needs no password. Every email is saved first and taken off the list only after it was accepted,
 * so a short break in the connection never loses one.
 * The password stays on the server and is never sent to a browser.
 */
const nothing = { on: false, host: "smtp.gmail.com", port: 465, user: "", password: "", sender: "" };
/** `sent` has the times of the emails the hosting sent in the last day, `log` what happened to the last emails. */
const empty = { items: [], last: null, sent: [], log: [] };
const minute = 60 * 1000;
const day = 24 * 60 * minute;
/** Hostinger sends no more than this without a password. What is over the limit would get lost, so it waits here. */
export const hostingLimit = { minute: 10, day: 100 };
/** How long to wait after each failed try. After the last one the email is given up: the lead is still saved. */
const waits = [2, 10, 60, 360, 1440, 1440].map((minutes) => minutes * minute);
const mostWaiting = 500;
const mostLogged = 15;

export const emailsIn = (text) => text.split(/[\s,;]+/).filter(isEmail);

export const readMail = async () => ({ ...nothing, ...(await readJson("mail")) });
export const changeMail = (change) => updateJson("mail", nothing, (data) => ({ ...nothing, ...data, ...change }));
export const readOutbox = async () => ({ ...empty, ...(await readJson("outbox", empty)) });

/** The mail program of the server, the one PHP uses too. "" when there is none, such as on a Windows computer. */
async function mailProgram() {
  for (const path of [process.env.SENDMAIL_PATH, "/usr/sbin/sendmail", "/usr/lib/sendmail", "/usr/bin/sendmail"]) {
    if (!path) continue;
    const isThere = await access(path, constants.X_OK).then(
      () => true,
      () => false,
    );
    if (isThere) return path;
  }
  return "";
}

/** The address the hosting itself sends from, or "" when only the mail program knows it. */
export function hostingAddress() {
  try {
    const address = `${userInfo().username}@${hostname()}`;
    return isEmail(address) ? address : "";
  } catch {
    return "";
  }
}

/** How email goes out now: `way` is "mailbox", "hosting", or "" when there is no way yet. */
export async function mailWay() {
  const mail = await readMail();
  if (mail.on) return { ...mail, way: "mailbox" };
  const program = await mailProgram();
  return { way: program ? "hosting" : "", program, sender: mail.sender };
}

/** The usual addresses: "Email for alerts" in the dashboard, or else the email address of the company. */
export async function alertAddresses() {
  const { settings, site } = await getContent();
  const list = emailsIn(settings.alertEmail);
  return list.length ? list : emailsIn(site.email);
}

/** Who gets the emails of a form: its own list, or else the usual addresses. Read when an email goes out. */
async function addressesOf(form) {
  const own = (await getContent()).forms[form]?.emails ?? [];
  return own.length ? own : alertAddresses();
}

/** What went wrong, in plain words. */
function mailProblem(error, { host, program }) {
  const details = String(error?.response || error?.stderr || error?.message || "").trim().slice(0, 200);
  if (program)
    return error?.killed
      ? "Your hosting took too long to send the email."
      : `Your hosting didn’t send the email. It says: ${details}`;
  if (error?.code === "EAUTH")
    return /gmail|google/.test(host)
      ? "Google didn’t accept this email address and app password. Use an app password, not the normal password."
      : `The mail server didn’t accept this email address and password. It says: ${details}`;
  if (error?.code === "EDNS" || error?.code === "ENOTFOUND") return `There is no mail server called ${host}.`;
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "ECONNREFUSED", "ETLS"].includes(error?.code))
    return `The mail server ${host} doesn’t answer, or your hosting blocks it. It says: ${details}`;
  return `The email was refused. It says: ${details}`;
}

/** Starts a program, gives it the text, and waits until it is done. When it fails, `stderr` has what it said. */
const run = (program, args, text) =>
  new Promise((done, fail) => {
    // Hostinger wraps the functions that start programs, so this uses only the plainest one.
    const child = spawn(program, args, { stdio: ["pipe", "ignore", "pipe"] });
    let stderr = "";
    let killed = false;
    const timer = setTimeout(() => {
      killed = true;
      child.kill();
    }, 30000);
    child.stderr.on("data", (part) => (stderr += part));
    child.on("error", (error) => {
      clearTimeout(timer);
      fail(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) done();
      else fail(Object.assign(new Error(`The mail program stopped with code ${code}.`), { stderr, killed }));
    });
    // When the program stops early, its own message says why.
    child.stdin.on("error", () => {});
    child.stdin.end(text);
  });

/** Gives one email to the mail program of the hosting, the way PHP does it. */
async function sendByHosting({ program, sender }, message) {
  const writer = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: "unix" });
  const address = sender || hostingAddress();
  const mail = await writer.sendMail({
    ...message,
    // Without an address here, the mail program puts in its own.
    from: address ? { name: message.from.name, address } : undefined,
    // Otherwise it would name the domain of the visitor, which looks like a fake.
    messageId: `<${randomUUID()}@${address.split("@")[1] || hostname()}>`,
  });
  await run(program, ["-i", ...(sender ? ["-f", sender] : []), ...mail.envelope.to], mail.message);
  // The hosting may count an email to two people as two.
  const now = mail.envelope.to.map(() => Date.now());
  await updateJson("outbox", empty, (data) => ({ ...data, sent: [...sentToday(data), ...now] }));
}

const sentToday = ({ sent = [] }) => sent.filter((at) => at > Date.now() - day);

function isOverLimit(data) {
  const today = sentToday(data);
  return (
    today.length >= hostingLimit.day ||
    today.filter((at) => at > Date.now() - minute).length >= hostingLimit.minute
  );
}

/** Sends one email now. Gives { to } and maybe { problem }, and never throws. */
export async function sendNow(settings, { subject, text, replyTo, form }) {
  let to = [];
  try {
    const { site } = await getContent();
    to = await addressesOf(form);
    const message = {
      from: { name: `${site.name} website`, address: settings.user },
      to,
      ...(replyTo && isEmail(replyTo.address) ? { replyTo } : {}),
      subject,
      text,
    };
    await (settings.program ? sendByHosting : sendByMailbox)(settings, message);
    return { to };
  } catch (error) {
    return { to, problem: mailProblem(error, settings) };
  }
}

async function sendByMailbox({ host, port, user, password }, message) {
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
    await transport.sendMail(message);
  } finally {
    transport.close();
  }
}

/** What the dashboard shows about the last emails. */
export function noteEmail({ log = [] }, { subject, to, problem = "" }) {
  const at = new Date().toISOString();
  return { last: { at, problem }, log: [{ at, subject, to, problem }, ...log].slice(0, mostLogged) };
}

/** Puts an email on the list. Nothing is kept while there is no way to send it. */
export async function queueMail(mail) {
  if (!(await mailWay()).way) return false;
  const item = { id: randomUUID(), at: new Date().toISOString(), tries: 0, next: 0, ...mail };
  await updateJson("outbox", empty, (data) => ({ ...data, items: [...data.items, item].slice(-mostWaiting) }));
  return true;
}

/** Sends everything that is due. Taking an email first moves its next try, so two servers never send it twice. */
export async function sendWaiting() {
  const settings = await mailWay();
  if (!settings.way) return;
  for (;;) {
    let item;
    await updateJson("outbox", empty, (data) => {
      if (settings.way === "hosting" && isOverLimit(data)) return;
      item = data.items.find((entry) => entry.next <= Date.now());
      if (!item) return;
      item.next = Date.now() + waits[Math.min(item.tries, waits.length - 1)];
      item.tries++;
      return data;
    });
    if (!item) return;
    const { to, problem = "" } = await sendNow(settings, item);
    await updateJson("outbox", empty, (data) => ({
      ...data,
      items: data.items.filter(({ id }) => id !== item.id || (problem && item.tries < waits.length)),
      ...noteEmail(data, { subject: item.subject, to, problem }),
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
