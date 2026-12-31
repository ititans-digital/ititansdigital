import "server-only";
import { readJson, updateJson } from "@/lib/store";

/**
 * Talks to the iTitans CRM. Customers pay on the CRM's own page, so card numbers never reach this website,
 * and the CRM makes the lead once the money is in. The key stays on the server and is never sent to a browser.
 */
const home = "https://crm.ititansdigital.com";
const api = `${home}/api/public/website-payments`;
const nothing = { on: false, key: "" };

export const isKey = (key) => /^itw_[\w-]{8,200}$/.test(key);

/** The key saved in the dashboard, or else the one set on the server as ITITANS_API_KEY. */
export async function readCrm() {
  const saved = await readJson("crm");
  const own = process.env.ITITANS_API_KEY?.trim() ?? "";
  const key = saved?.key || own;
  // A key on the server is enough to start. The switch in the dashboard can still turn payments off.
  return { key, fromServer: !!key && !saved?.key, on: !!key && (saved ? saved.on : true) };
}

export const changeCrm = (change) =>
  updateJson("crm", nothing, (data) => ({ ...nothing, ...data, ...change }));

/** True when customers can pay online. */
export const paysOnline = async () => (await readCrm()).on;

/** Sends one request. Gives { data } or { problem, code }, and never throws. */
async function call(path, { key, body } = {}) {
  let response;
  try {
    response = await fetch(api + path, {
      method: body ? "POST" : "GET",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${key ?? (await readCrm()).key}`,
        ...(body ? { "content-type": "application/json" } : {}),
      },
      body: body && JSON.stringify(body),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return { problem: "The CRM didn’t answer. Try again in a minute.", code: 0 };
  }
  const data = await response.json().catch(() => null);
  const { status: code } = response;
  if (response.ok && data && typeof data === "object") return { data };
  const details = typeof data?.error === "string" ? ` It says: ${data.error.slice(0, 300)}` : "";
  if (code === 401 || code === 403)
    return { problem: "The CRM didn’t accept the API key. Paste it again, or ask for a new one.", code };
  if (code >= 500)
    return { problem: `The CRM can’t take payments right now. Try again later.${details}`, code };
  return { problem: `The CRM refused the request (${code}).${details}`, code };
}

/** Tries a key by asking for a payment that can't exist: only a working key gets "not found". */
export async function tryKey(key) {
  const { problem, code } = await call("/000000000000000000000000", { key });
  return code === 400 || code === 404 ? {} : { problem };
}

const isPayPage = (address) => {
  try {
    const { origin, pathname } = new URL(address);
    return origin === home && pathname.startsWith("/pay/");
  } catch {
    return false;
  }
};

const cents = (dollars) => Math.round(Number(dollars) * 100);

/**
 * Makes the payment of an order, or gets the same one again. `url` is private: anyone who has it sees the
 * invoice, so it is never logged.
 */
export async function createPayment({ ref, customer, item, amount, page }) {
  const { data, problem, code } = await call("", {
    body: {
      orderId: ref,
      customer,
      items: [{ name: item.slice(0, 200), amount: amount / 100 }],
      currency: "usd",
      returnUrl: page,
    },
  });
  if (problem) return { problem, code };
  const isRight =
    typeof data.paymentId === "string" &&
    data.orderId === ref &&
    cents(data.amountTotal) === amount &&
    (data.status === "paid" || isPayPage(data.payUrl));
  if (!isRight) return { problem: "The CRM sent an answer we didn’t understand.", code: 0 };
  return { id: data.paymentId, url: data.payUrl ?? "", status: data.status, expires: data.expiresAt ?? "" };
}

/** What the CRM says about a payment: pending, paid, canceled or refunded. */
export async function lookUpPayment(id) {
  const { data, problem, code } = await call(`/${encodeURIComponent(id)}`);
  if (problem) return { problem, code };
  if (typeof data.status !== "string")
    return { problem: "The CRM sent an answer we didn’t understand.", code: 0 };
  return {
    status: data.status,
    ref: data.orderId,
    amount: cents(data.amountTotal),
    paidAt: data.paidAt ?? "",
  };
}
