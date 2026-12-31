const storageKey = "ititans";

/** Answers are kept in the browser for 30 days, so forms can fill themselves in. */
export function readVisitor() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (saved && Date.now() - saved.at < 30 * 24 * 60 * 60 * 1000) return saved;
  } catch {}
  return {
    at: Date.now(),
    visitor: Math.random().toString(36).slice(2) + Date.now().toString(36),
    answers: {},
    steps: {},
  };
}

export function saveVisitor(changes) {
  const next = { ...readVisitor(), ...changes, at: Date.now() };
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {}
  return next;
}

let firstPage = true;

/** True in the preview of the dashboard, which is not a visit. */
const isPreview = () => window.self !== window.top;

/** Counts one page view for the dashboard. No name, address or cookie is sent. */
export function countVisit(missing = false) {
  if (isPreview()) return;
  const first = firstPage;
  if (!missing) firstPage = false;
  try {
    navigator.sendBeacon(
      "/api/hit",
      JSON.stringify({ path: location.pathname, from: document.referrer, first, missing }),
    );
  } catch {}
}

/** Sends an event to the Meta pixel, when one is installed. */
export function track(name, details = {}) {
  try {
    window.fbq?.("trackCustom", name, details);
  } catch {}
}

export function recordVisit() {
  if (isPreview()) return;
  const params = new URLSearchParams(location.search);
  const firstSource = readVisitor().source;
  const source = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
  ]) {
    const value = params.get(key);
    if (value) source[key] = value.slice(0, 200);
  }
  saveVisitor({
    source: {
      landing: location.pathname,
      first: new Date().toISOString(),
      referrer: document.referrer.slice(0, 200),
      ...source,
      ...firstSource,
      latest: `${location.pathname} ${new Date().toISOString()}`,
    },
  });
}
