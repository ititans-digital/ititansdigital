// Collects the text inside forms, calculators and phone drawings for the dashboard: npm run words
// Run it after changing such text in the code. It writes lib/wording/list.js.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const { parse } = createRequire(import.meta.url)("next/dist/compiled/babel/parser.js");

const places = {
  "Order form": ["components/Buy.jsx"],
  "Find your plan": ["components/Qualify.jsx"],
  "Booking calendar": ["components/Calendar.jsx", "components/MyBooking.jsx"],
  "Value calculator": ["components/Value.jsx"],
  "Calculator for messages": ["components/Grow.jsx"],
  "Free tools": ["components/Tool.jsx"],
  "Our promise and slider": [
    "components/Promise.jsx",
    "components/PromiseAnswer.jsx",
    "components/Hundred.jsx",
    "components/TradePicker.jsx",
  ],
  "Message form": ["components/ContactForm.jsx", "components/ContactDetails.jsx"],
  "Payment page": ["components/PayButton.jsx", "app/pay/[order]/[key]/page.jsx", "app/pay/layout.jsx"],
  "Messages when something is wrong": [
    "lib/form-check.js",
    "components/FormFields.jsx",
    "lib/actions.js",
    "lib/api.js",
    "lib/payments.js",
  ],
  "Phone drawings": ["components/Phone.jsx"],
  "Google Local Services Ads page": ["components/service/LocalAds.jsx"],
  "Google Business Profile page": ["components/service/Profile.jsx"],
  "Google Search ads page": ["components/service/SearchAds.jsx"],
  "SEO and AI search page": ["components/service/Seo.jsx"],
  "Apple Maps and Bing Maps page": ["components/service/Maps.jsx", "components/service/MapMatch.jsx"],
  "ChatGPT ads page": ["components/service/ChatAds.jsx"],
  "Facebook and Instagram ads page": ["components/service/MetaAds.jsx"],
  "Website page": ["components/service/Website.jsx", "components/service/BeforeAfter.jsx"],
  "Landing page page": ["components/service/Landing.jsx"],
  "Facebook and Instagram posts page": ["components/service/Social.jsx"],
  "Reddit and X posts page": ["components/service/Reddit.jsx"],
  "AI video posts page": ["components/service/AiVideo.jsx"],
  "Missed-call text-back page": ["components/service/TextBack.jsx", "components/service/TextPicker.jsx"],
  "AI receptionist page": ["components/service/Receptionist.jsx"],
  "Customer list page": ["components/service/Crm.jsx"],
  "Review requests page": ["components/service/Reviews.jsx", "components/service/StarMath.jsx"],
  "Email follow-ups page": ["components/service/Email.jsx", "components/service/Inbox.jsx"],
  "AI Concierge page": ["components/service/Concierge.jsx", "components/service/PickTasks.jsx"],
  "Call tracking page": ["components/service/Tracking.jsx"],
  "Monthly report page": ["components/service/Report.jsx"],
  "All service pages": ["components/service/Band.jsx", "components/service/pages.js"],
  "Pictures of the services": [
    "components/service/scenes/Scene.jsx",
    "components/service/scenes/found.jsx",
    "components/service/scenes/chosen.jsx",
    "components/service/scenes/booked.jsx",
    "components/service/scenes/tracking.jsx",
  ],
};
const used = Object.values(places).flat();
const others = [...readdirSync("components").map((name) => `components/${name}`), "app/go/layout.jsx"].filter(
  (file) => file.endsWith("x") && !used.includes(file) && readFileSync(file, "utf8").includes("@jsxImportSource"),
);
places["Everywhere else"] = others;

/** Attributes and options that hold code, not text for visitors. */
const codeNames =
  /^(className|look|style|type|href|to|id|key|name|kind|autoComplete|inputMode|pattern|role|src|d|fill|stroke\w*|viewBox|transform|points|method|action|target|rel|n|cx|cy|r|x|y|width|height|preserveAspectRatio|gradientUnits|fontFamily|textAnchor|preload|property|error_code|mode|status|month|day|weekday|hour|minute|dateStyle|timeStyle|timeZone\w*|year|currency|step|reason)$/;

const isText = (text) =>
  /[A-Za-z]{2}/.test(text) &&
  /^[^a-z]*[A-Z]|[a-z,.’?!:]\s|\s[a-z]|^\{\d\}/.test(text) &&
  !/^(M-?\d|\(prefers|autoplay;|BEGIN:|IT-|[A-Z_]{3,}$|https?:|\/|#|var\(|clamp\(|[A-Z][a-z]+(, |,)[A-Z][a-z]+,)/.test(text) &&
  !/^[a-z]+[A-Z]\w*$|^[\w-]+\/[\w-]+$|^\d+(px|%)|^\{\d\}(px|em|%)$/.test(text) &&
  !/^([\d.]+(px|em|%)?\s)+|\bsolid #|\b(use client|sans-serif)\b/.test(text);

const jsxText = (value) => {
  const lines = value.split("\n");
  return lines
    .map((line, at) => {
      let next = line.replace(/\t/g, " ");
      if (at) next = next.trimStart();
      if (at < lines.length - 1) next = next.trimEnd();
      return next;
    })
    .filter(Boolean)
    .join(" ");
};

function collect(file) {
  const found = [];
  const add = (text) => {
    const core = text.trim();
    if (isText(core)) found.push(core);
  };
  const visit = (node, parent, place) => {
    if (!node || typeof node.type !== "string") return;
    switch (node.type) {
      case "ImportDeclaration":
      case "ExportAllDeclaration":
      case "Directive":
        return;
      case "JSXAttribute":
        if (codeNames.test(node.name.name)) return;
        break;
      case "ObjectProperty":
        if (codeNames.test(node.key.name ?? node.key.value ?? "")) return;
        if (node.computed) visit(node.key, node);
        return visit(node.value, node);
      case "MemberExpression":
      case "OptionalMemberExpression":
        return visit(node.object, node);
      case "BinaryExpression":
        if (/^[=!<>]/.test(node.operator)) return;
        break;
      case "SwitchCase":
        return node.consequent.forEach((item) => visit(item, node));
      case "CallExpression": {
        const name = node.callee.name ?? node.callee.property?.name;
        if (/^(track|useState|test|includes|startsWith|endsWith|split|replace|join|querySelector\w*|getElementById|addEventListener|removeEventListener|toLocale\w*|DateTimeFormat|get|set|error|require|match|createElement|setAttribute|dispatchEvent|tooMany)$/.test(name)) {
          visit(node.callee, node);
          return node.arguments
            .filter((item) => !/Literal$/.test(item.type) || name === "useState")
            .forEach((item) => visit(item, node));
        }
        break;
      }
      case "NewExpression":
        if (/^(RegExp|Intl|Event|CustomEvent|Error)$/.test(node.callee.name ?? node.callee.object?.name)) return;
        break;
      case "JSXText":
        return add(jsxText(node.value));
      case "StringLiteral":
        return add(node.value);
      case "TemplateLiteral":
        if (node.expressions.length < 6)
          add(node.quasis.map((item, at) => item.value.cooked + (at < node.expressions.length ? `{${at + 1}}` : "")).join(""));
        node.expressions.forEach((item) => visit(item, node));
        return;
      case "TaggedTemplateExpression":
        return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (key === "loc" || /omments$/.test(key)) continue;
      if (Array.isArray(value)) value.forEach((item) => visit(item, node));
      else if (value && typeof value === "object") visit(value, node);
    }
  };
  const code = readFileSync(file, "utf8");
  visit(parse(code, { sourceType: "module", plugins: ["jsx"] }).program);
  return found;
}

const seen = new Set();
const list = Object.entries(places)
  .map(([place, files]) => [
    place,
    files.flatMap(collect).filter((text) => !seen.has(text) && seen.add(text)),
  ])
  .filter(([, texts]) => texts.length);
writeFileSync(
  "lib/wording/list.js",
  `/** Made by npm run words. Do not edit by hand. */\nexport const wordingList = ${JSON.stringify(list, null, 2)};\n`,
);
console.log(list.map(([place, texts]) => `${place}: ${texts.length}`).join("\n"));
