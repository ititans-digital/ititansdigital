import "server-only";
import { conform } from "@/lib/conform";
import { defaults } from "@/lib/defaults";

const safe = (text) =>
  text.replace(/[&<>"']/g, (letter) => `&#${letter.charCodeAt(0)};`).replace(/\n/g, "<br>");

/** The page visitors see while the website is closed. It stands alone, so it works whatever else is changed. */
export function closedPage(sections) {
  const read = (key) => (key in sections ? conform(defaults[key], sections[key], key) : defaults[key]);
  const { heading, text, showContact } = read("status");
  const { colors, logo } = read("design");
  const { name, phone, email } = read("site");
  const digits = phone.replace(/\D/g, "");
  const contact = showContact
    ? `<p><a href="tel:+${digits.length === 10 ? "1" : ""}${digits}">${safe(phone)}</a> &nbsp; <a href="mailto:${safe(email)}">${safe(email)}</a></p>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${safe(heading)} | ${safe(name)}</title>
<style>
body { margin: 0; min-height: 100vh; display: grid; place-items: center; font: 20px/1.5 system-ui, sans-serif; color: ${colors.textColor}; background: ${colors.palePurple}; }
main { max-width: 34em; padding: 40px 24px; }
h1 { font-size: clamp(34px, 6vw, 56px); line-height: 1.1; margin: 32px 0 16px; }
a { color: ${colors.mainColor}; }
</style>
</head>
<body>
<main>
<img src="${safe(logo)}" alt="${safe(name)}" width="150">
<h1>${safe(heading)}</h1>
<p>${safe(text)}</p>
${contact}
</main>
</body>
</html>`;
}
