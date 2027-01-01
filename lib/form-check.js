/** Checks the answers of a form, the same way in the browser and on the server. */
const missing = {
  name: "Enter your name.",
  email: "Enter a real email address.",
  phone: "Enter a 10-digit phone number.",
  company: "Enter your business name.",
  zip: "Enter a 5-digit ZIP code.",
  message: "Tell us how we can help.",
};

const forms = {
  email: /^\S+@\S+\.\S+$/,
  phone: /^1?\d{10}$/,
  zip: /^\d{5}$/,
};

export const choicesOf = ({ choices }) =>
  choices
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** The first thing that is wrong: [message, field], or null. Fields added in the dashboard are in `given.extra`. */
export function formProblem(fields, given) {
  for (const item of fields) {
    if (!item.show) continue;
    const { id, kind, label, required } = item;
    const answer = kind ? given.extra?.[id] : given[id];
    const text = answer === true ? "Yes" : String(answer || "").trim();
    if (!text && !required) continue;
    const isRight = kind
      ? text && (kind !== "choice" || choicesOf(item).includes(text))
      : text && (forms[id]?.test(id === "phone" ? text.replace(/\D/g, "") : text) ?? true);
    if (isRight) continue;
    return [missing[id] ?? (kind === "tick" ? `Please tick “${label}”.` : `Please answer “${label}”.`), id];
  }
  return null;
}
