import "server-only";
import { randomBytes } from "node:crypto";
import { createPayment, lookUpPayment, readCrm } from "@/lib/crm";
import { readLeads } from "@/lib/leads";
import { readJson, updateJson } from "@/lib/store";

const nothing = { orders: [] };
const minute = 60 * 1000;
const day = 24 * 60 * minute;

export const readPayments = async () => (await readJson("payments", nothing)).orders;

const changeOrder = (order, change) =>
  updateJson("payments", nothing, (data) => {
    const record = data.orders.find((item) => item.order === order);
    if (!record) return;
    change(record);
    return data;
  });

/** Every order gets a payment page with a secret address, also when online payment is off. */
export async function addPayment(details) {
  const record = {
    ...details,
    key: randomBytes(18).toString("base64url"),
    created: new Date().toISOString(),
  };
  await updateJson("payments", nothing, (data) => ({ orders: [record, ...data.orders] }));
  return record;
}

export const pagePath = ({ order, key }) => `/pay/${order}/${key}`;

export async function findPayment(order, key) {
  const record = (await readPayments()).find((item) => item.order === order);
  return record && typeof key === "string" && record.key === key ? record : undefined;
}

export const isPaid = (record) => record.payment?.status === "paid";

/**
 * Asks the CRM about the payment of an order. This is the only way an order becomes paid:
 * the visit after paying proves nothing, and only the payment id we saved ourselves is used.
 */
export async function checkPayment(record) {
  const { payment } = record;
  if (!payment || !(await readCrm()).key) return { record };
  const { status, ref, amount, paidAt, problem } = await lookUpPayment(payment.id);
  if (problem) return { record, problem };
  await changeOrder(record.order, (saved) => {
    // Another payment was started in the meantime. This answer is about the old one.
    if (saved.payment?.id !== payment.id) return;
    const isWrong = status === "paid" && (ref !== payment.ref || amount !== record.amount);
    const now = new Date().toISOString();
    saved.payment.status = isWrong ? "wrong" : status;
    saved.payment.checked = now;
    if (status === "paid" && !saved.payment.paid) saved.payment.paid = paidAt || now;
    saved.problem = "";
  });
  return { record: (await findPayment(record.order, record.key)) ?? record };
}

/** Two clicks on one order wait for each other, so they share one payment. */
const locks = (globalThis.__paying ??= new Map());
function oneAtATime(name, run) {
  const result = (locks.get(name) ?? Promise.resolve()).then(run, run);
  const settled = result
    .catch(() => {})
    .then(() => {
      if (locks.get(name) === settled) locks.delete(name);
    });
  locks.set(name, settled);
  return result;
}

/** Who pays, as the CRM wants it: a phone number needs its country code. */
async function customerOf(record) {
  const lead = (await readLeads()).leads.find((item) => item.id === record.lead);
  if (!lead) return null;
  const event = lead.events.findLast((item) => item.type === "order" && item.order === record.order);
  const digits = (event?.phone || lead.phone).replace(/\D/g, "").replace(/^1/, "");
  return {
    name: event?.name || lead.name,
    email: lead.email,
    phone: `+1${digits}`,
    businessName: record.company,
  };
}

/** Gives { url } of the CRM's payment page, { paid: true }, or { problem }. */
export const startPayment = (order, key, origin) =>
  oneAtATime(order, async () => {
    const found = await findPayment(order, key);
    if (!found) return { problem: "Unknown order." };
    // Never open a second payment before we know the first one wasn't paid.
    const { record, problem } = await checkPayment(found);
    if (isPaid(record)) return { paid: true };
    if (["wrong", "refunded"].includes(record.payment?.status))
      return { problem: "This order can’t be paid online any more." };
    const fail = async (text) => {
      await changeOrder(order, (saved) => void (saved.problem = text));
      console.error(`Payment of order ${order}: ${text}`);
      return { problem: text };
    };
    if (problem) return { ...(await fail(problem)), unsure: true };
    const customer = await customerOf(record);
    if (!customer) return fail("The lead of this order was deleted, so the CRM can’t get a name and phone.");
    if (!origin.startsWith("https://"))
      return fail(
        "Online payment only works on the live website, because its address must start with https.",
      );

    // The same order number gives the same payment back. A canceled or changed order needs a new one.
    let round = (record.round ?? 1) + (record.payment?.status === "canceled" ? 1 : 0);
    const make = (ref) =>
      createPayment({
        ref,
        customer,
        item: `${record.planName} plan, first payment`,
        amount: record.amount,
        page: origin + pagePath(record),
      });
    const refOf = () => (round > 1 ? `${order}-${round}` : order);
    let made = await make(refOf());
    for (let more = 0; made.code === 409 && more < 4; more++) {
      round++;
      made = await make(refOf());
    }
    if (round !== (record.round ?? 1)) await changeOrder(order, (saved) => void (saved.round = round));
    if (made.problem) return fail(made.problem);
    await changeOrder(order, (saved) => {
      saved.problem = "";
      saved.payment = {
        id: made.id,
        ref: refOf(),
        status: "pending",
        started: saved.payment?.id === made.id ? saved.payment.started : new Date().toISOString(),
        expires: made.expires,
        checked: "",
      };
    });
    if (made.status !== "paid") return { url: made.url };
    const checked = await checkPayment(await findPayment(order, key));
    return isPaid(checked.record) ? { paid: true } : { problem: checked.problem ?? "Unknown.", unsure: true };
  });

/** When a payment must be checked again: every 10 minutes on its first day, then once a day until it ends. */
function isDue({ payment }, now) {
  if (!payment) return false;
  const since = now - new Date(payment.checked || payment.started);
  if (payment.status === "pending") {
    if (now - new Date(payment.started) < day) return since >= 9 * minute;
    const last = new Date(payment.expires || payment.started).getTime() + day;
    return since >= day && now < last;
  }
  // A paid order can still be refunded.
  return payment.status === "paid" && since >= day && now - new Date(payment.paid) < 90 * day;
}

/** Finds customers who paid and closed the page before coming back. `all` also checks what isn't due yet. */
export async function checkOpenPayments(all = false) {
  if (!(await readCrm()).key) return {};
  const now = Date.now();
  const list = (await readPayments())
    .filter((record) =>
      all ? ["pending", "paid", "wrong"].includes(record.payment?.status) : isDue(record, now),
    )
    .slice(0, 50);
  let problem;
  for (const record of list) {
    ({ problem } = await checkPayment(record));
    // The CRM is down or the key is wrong: the others would fail too.
    if (problem) break;
  }
  return { problem };
}

/** Runs for as long as the website runs. */
export function watchPayments() {
  clearInterval(globalThis.__watching);
  globalThis.__watching = setInterval(
    () => checkOpenPayments().catch((error) => console.error("Checking payments:", error.message)),
    Number(process.env.PAYMENT_CHECK_MS) || 10 * minute,
  );
  globalThis.__watching.unref();
}

export const originOf = (headers) => {
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  const isLocal = /^(localhost|127\.|192\.168\.|10\.)/.test(host);
  return `${headers.get("x-forwarded-proto") ?? (isLocal ? "http" : "https")}://${host}`;
};
