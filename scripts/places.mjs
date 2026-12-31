// Notes where each piece of page text sits, so the dashboard can group and name it: npm run words
// It reads the page files and writes lib/text-places.js: { home: { someText: ["hero", "Main heading"] } }.
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const { parse } = createRequire(import.meta.url)("next/dist/compiled/babel/parser.js");
const kinds = {
  h1: "Main heading",
  h2: "Heading",
  h3: "Small heading",
  h4: "Small heading",
  summary: "Heading",
  th: "Table heading",
  a: "Link",
  Link: "Link",
  Explore: "Button",
  button: "Button",
  li: "List item",
};
const attributes = { title: "Heading", heading: "Heading", label: "Label", placeholder: "Example in a box", alt: "Picture description" };

const places = {};
for (const file of [...globSync("app/**/*.jsx"), ...globSync("components/*.jsx")].sort()) {
  const code = readFileSync(file, "utf8");
  if (!code.includes("getCopy(")) continue;
  const scope = [];
  const visit = (node, trail) => {
    if (!node || typeof node.type !== "string") return;
    const isFunction = /Function/.test(node.type);
    if (isFunction) scope.push(scope.at(-1));
    if (node.type === "VariableDeclarator" && node.id.name === "t") {
      const call = JSON.stringify(node.init).match(/"name":"getCopy".*?"value":"(\w+)"/);
      if (call) scope[scope.length - 1] = call[1];
    }
    if (node.type === "MemberExpression" && node.object.name === "t" && !node.computed && scope.at(-1)) {
      const page = (places[scope.at(-1)] ??= {});
      page[node.property.name] ??= describe(trail);
    }
    const at = node.type === "JSXElement" && headingAt(node);
    if (at) {
      const [name, key] = at.split(".");
      const inside = [...trail, node];
      (places[name] ??= {})[key] = [...describe(inside), `h${levelOf(node)}`];
    }
    const next = /^JSX(Element|Attribute)$/.test(node.type) ? [...trail, node] : trail;
    for (const [key, value] of Object.entries(node)) {
      if (key === "loc" || /omments$/.test(key)) continue;
      if (Array.isArray(value)) value.forEach((item) => visit(item, next));
      else if (value && typeof value === "object") visit(value, next);
    }
    if (isFunction) scope.pop();
  };
  visit(parse(code, { sourceType: "module", plugins: ["jsx"] }).program, []);
}

/** The ("home.someText") of an element with a changeable heading, also when it is only the usual one. */
function headingAt(node) {
  const value = node.openingElement.attributes.find((item) => item.name?.name === "at")?.value;
  return value?.value ?? value?.expression?.right?.value;
}

function levelOf(node) {
  const level = node.openingElement.attributes.find((item) => item.name?.name === "level")?.value;
  return level?.expression.value ?? 2;
}

function describe(trail) {
  const nameOf = (node) => (node.type === "JSXElement" ? node.openingElement.name.name : node.name.name);
  const attribute = (node, name) =>
    node.openingElement?.attributes.find((item) => item.name?.name === name)?.value?.value;
  const at = trail.findIndex((node) => node.type === "JSXElement" && nameOf(node) === "Arrange");
  const part = at < 0 ? "" : (trail.slice(at + 1).find((node) => node.type === "JSXElement" && attribute(node, "key")));
  let kind = "Text";
  for (const node of [...trail].reverse()) {
    const name = nameOf(node);
    if (node.type === "JSXElement" && (name === "Heading" || headingAt(node))) {
      kind = kinds[`h${levelOf(node)}`];
      break;
    }
    if (/\bbtn\b/.test(attribute(node, "className") ?? "")) kind = "Button";
    else if (node.type === "JSXAttribute" ? attributes[name] : kinds[name]) kind = (node.type === "JSXAttribute" ? attributes : kinds)[name];
    else if (["strong", "span", "b", "em", "small", "br"].includes(name)) continue;
    break;
  }
  return [part ? attribute(part, "key") : "", kind];
}

writeFileSync(
  "lib/text-places.js",
  `/** Made by npm run words. Do not edit by hand. */\nexport const textPlaces = ${JSON.stringify(places, null, 1)};\n`,
);
console.log(`Text places: ${Object.values(places).reduce((sum, page) => sum + Object.keys(page).length, 0)}`);
