import "server-only";
import { createPrivateKey, createSign } from "node:crypto";
import { getContent } from "@/lib/content";
import { readJson, updateJson } from "@/lib/store";

/**
 * Reads Search Console and PageSpeed Insights. The keys are kept in `data/google.json`, may only read,
 * and are never sent to a browser.
 */
const nothing = { email: "", key: "", site: "", speedKey: "" };

export const readGoogle = async () => ({ ...nothing, ...(await readJson("google", nothing)) });

export const changeGoogle = (change) =>
  updateJson("google", nothing, (data) => ({ ...nothing, ...data, ...change }));

/** Answers are kept for an hour. Search Console itself changes about once a day. */
const shared = (globalThis.__google ??= { answers: new Map(), token: null });
const hour = 60 * 60 * 1000;

export const forgetAnswers = () => {
  shared.answers.clear();
  shared.token = null;
};

async function send(address, { body, headers, wait = 20000, form } = {}) {
  let response;
  try {
    response = await fetch(address, {
      method: body || form ? "POST" : "GET",
      headers: {
        accept: "application/json",
        ...(body ? { "content-type": "application/json" } : {}),
        ...headers,
      },
      body: form ? new URLSearchParams(form) : body && JSON.stringify(body),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(wait),
    });
  } catch (error) {
    return {
      problem:
        error.name === "TimeoutError"
          ? "Google took too long to answer. Try again."
          : "Google didn’t answer. Try again in a minute.",
    };
  }
  const data = await response.json().catch(() => null);
  if (response.ok && data) return { data };
  const text = data?.error?.message ?? data?.error_description ?? "";
  return {
    code: response.status,
    text: String(text).slice(0, 300),
    problem: `Google refused the request. ${text}`,
  };
}

/** Reads the key file of a service account. Gives { email, key } or { problem }. */
export function readKeyFile(text) {
  let file;
  try {
    file = JSON.parse(String(text).slice(0, 20000));
  } catch {
    return { problem: "This isn’t the JSON key file. Choose the .json file that Google downloaded." };
  }
  if (file?.type !== "service_account" || typeof file.client_email !== "string")
    return {
      problem: "This is another kind of Google file. Make a key for a service account, of the type JSON.",
    };
  if (!/^[\w.-]+@[\w.-]+\.gserviceaccount\.com$/.test(file.client_email))
    return { problem: "The email address in this file isn’t from a service account." };
  try {
    if (createPrivateKey(file.private_key).asymmetricKeyType !== "rsa") throw 0;
  } catch {
    return { problem: "The key in this file is damaged. Download a new one." };
  }
  return { email: file.client_email, key: file.private_key };
}

/** Signs in to Google as the service account. */
export async function signIn(account) {
  const { email, key } = account ?? (await readGoogle());
  if (!key) return { problem: "Search Console isn’t connected." };
  if (shared.token?.email === email && shared.token.until > Date.now()) return { token: shared.token.value };
  const now = Math.floor(Date.now() / 1000);
  const part = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const text = `${part({ alg: "RS256", typ: "JWT" })}.${part({
    iss: email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(text).sign(key, "base64url");
  const { data, problem, code } = await send("https://oauth2.googleapis.com/token", {
    form: { grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${text}.${signature}` },
  });
  if (problem)
    return {
      problem: code ? "Google didn’t accept the key. It may have been deleted. Make a new one." : problem,
    };
  shared.token = { email, value: data.access_token, until: Date.now() + (data.expires_in - 120) * 1000 };
  return { token: data.access_token };
}

async function ask(address, body, account) {
  const name = `${address} ${JSON.stringify(body ?? "")}`;
  const kept = shared.answers.get(name);
  if (!account && kept && Date.now() - kept.at < hour) return { data: kept.data };
  const { token, problem: closed } = await signIn(account);
  if (closed) return { problem: closed };
  const { data, problem, code, text } = await send(address, {
    body,
    headers: { authorization: `Bearer ${token}` },
  });
  if (problem) {
    if (/has not been used|is disabled/i.test(text))
      return {
        problem:
          "Turn on the Google Search Console API in your Google Cloud project, then wait a few minutes.",
      };
    if (code === 403)
      return {
        problem: "This service account can’t see the website. Add its email address in Search Console.",
      };
    if (code === 429) return { problem: "Google’s daily limit is reached. Try again later." };
    return { problem };
  }
  if (shared.answers.size > 300) shared.answers.clear();
  shared.answers.set(name, { at: Date.now(), data });
  return { data };
}

const console3 = "https://www.googleapis.com/webmasters/v3/sites";

/** The websites this account may read, the one of this website first. */
export async function listSites(account) {
  const { data, problem } = await ask(console3, undefined, account);
  if (problem) return { problem };
  const host = new URL((await getContent()).site.url).hostname.replace(/^www\./, "");
  const isOwn = (name) => name.replace(/^(sc-domain:|https?:\/\/)(www\.)?/, "").replace(/\/$/, "") === host;
  const rank = (name) => (isOwn(name) ? (name.startsWith("sc-domain:") ? 0 : 1) : 2);
  const sites = (data.siteEntry ?? [])
    .filter((item) => item.permissionLevel !== "siteUnverifiedUser")
    .map((item) => item.siteUrl)
    .sort((a, b) => rank(a) - rank(b));
  return { sites, own: sites.filter(isOwn) };
}

const siteAddress = async () => `${console3}/${encodeURIComponent((await readGoogle()).site)}`;

/** Clicks, impressions, share of clicks and average position, split by `dimension` ("query", "page"…). */
export async function searchNumbers({ from, to, dimension, filters = {}, limit = 1000 }) {
  const list = Object.entries(filters)
    .filter(([, value]) => value)
    .map(([name, expression]) => ({ dimension: name, operator: "equals", expression }));
  const { data, problem } = await ask(`${await siteAddress()}/searchAnalytics/query`, {
    startDate: from,
    endDate: to,
    dimensions: dimension ? [dimension] : [],
    rowLimit: limit,
    ...(list.length ? { dimensionFilterGroups: [{ filters: list }] } : {}),
  });
  if (problem) return { problem, rows: [] };
  return { rows: (data.rows ?? []).map(({ keys, ...row }) => ({ name: keys?.[0] ?? "", ...row })) };
}

export async function listSitemaps() {
  const { data, problem } = await ask(`${await siteAddress()}/sitemaps`);
  return { problem, sitemaps: data?.sitemap ?? [] };
}

/** What Google knows about one page: whether it is in the index, and when it was last read. */
export async function inspectPage(address) {
  const { data, problem } = await ask("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    inspectionUrl: address,
    siteUrl: (await readGoogle()).site,
  });
  return problem ? { problem } : { result: data.inspectionResult?.indexStatusResult ?? {} };
}

const metrics = [
  ["first-contentful-paint", "First text or picture shows"],
  ["largest-contentful-paint", "Largest part shows"],
  ["total-blocking-time", "Time the page is stuck"],
  ["cumulative-layout-shift", "How much the page jumps"],
  ["speed-index", "How fast the page fills"],
];
const fieldNames = {
  LARGEST_CONTENTFUL_PAINT_MS: ["Largest part shows", (value) => `${(value / 1000).toFixed(1)} s`],
  INTERACTION_TO_NEXT_PAINT: ["Answer to a tap", (value) => `${value} ms`],
  CUMULATIVE_LAYOUT_SHIFT_SCORE: ["How much the page jumps", (value) => (value / 100).toFixed(2)],
};
const levels = { FAST: "good", AVERAGE: "warn", SLOW: "bad" };
export const speedLevel = (score) => (score >= 90 ? "good" : score >= 50 ? "warn" : "bad");
const plain = (text) =>
  String(text ?? "")
    .replace(/\s*\[Learn[^\]]*\]\([^)]*\)\.?/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

/** Runs PageSpeed Insights for one page, on a phone ("mobile") or computer ("desktop"). Takes up to a minute. */
export async function measureSpeed(address, strategy) {
  const { speedKey } = await readGoogle();
  const query = new URLSearchParams({ url: address, strategy, locale: "en-US" });
  for (const name of ["performance", "accessibility", "best-practices", "seo"])
    query.append("category", name);
  const { data, problem, code, text } = await send(
    `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${query}`,
    { wait: 110000, headers: speedKey ? { "x-goog-api-key": speedKey } : {} },
  );
  if (problem) {
    if (code === 429)
      return {
        problem: speedKey
          ? "Google’s daily limit is reached. Try again tomorrow."
          : "Google’s free line is full. Add your own API key below.",
      };
    if (/api key|has not been used|is disabled|blocked/i.test(text))
      return { problem: `Google didn’t accept the API key. ${text}` };
    if (/unable to reliably load|FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT|DNS/i.test(text))
      return { problem: `Google couldn’t open ${address}. Is the website live?` };
    return { problem };
  }
  const report = data.lighthouseResult ?? {};
  if (report.runtimeError?.code && report.runtimeError.code !== "NO_ERROR")
    return { problem: `Google couldn’t open ${address}. Is the website live?` };
  const score = (name) => Math.round((report.categories?.[name]?.score ?? 0) * 100);
  const audits = report.audits ?? {};
  const main = new Set(metrics.map(([id]) => id));
  return {
    result: {
      at: new Date().toISOString(),
      scores: {
        performance: score("performance"),
        accessibility: score("accessibility"),
        practices: score("best-practices"),
        seo: score("seo"),
      },
      metrics: metrics
        .filter(([id]) => audits[id])
        .map(([id, name]) => [
          name,
          audits[id].displayValue ?? "",
          speedLevel((audits[id].score ?? 0) * 100),
        ]),
      field: Object.entries(fieldNames).flatMap(([id, [name, show]]) => {
        const item = data.loadingExperience?.origin_fallback ? null : data.loadingExperience?.metrics?.[id];
        return item ? [[name, show(item.percentile), levels[item.category] ?? "warn"]] : [];
      }),
      fixes: (report.categories?.performance?.auditRefs ?? [])
        .map(({ id }) => audits[id])
        .filter((item) => item && !main.has(item.id) && typeof item.score === "number" && item.score < 0.9)
        .sort((a, b) => a.score - b.score)
        .slice(0, 12)
        .map((item) => [plain(item.title), plain(item.displayValue)]),
    },
  };
}
