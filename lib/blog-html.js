import "server-only";
import { parse } from "node-html-parser";
import { isAddress } from "@/lib/address";

/** What a blog post may contain. Every other tag is taken away and its text stays. */
const allowed = new Set(
  "p h2 h3 h4 ul ol li a strong em u s sub sup blockquote figure figcaption img table thead tbody tr th td br hr pre code aside".split(
    " ",
  ),
);
const renamed = { b: "strong", i: "em", h1: "h2", h5: "h4", h6: "h4", del: "s", strike: "s" };
/** Taken away with everything in it. */
const dropped = new Set(
  "script style head title meta link noscript template iframe object embed svg math form input select textarea button video audio canvas".split(
    " ",
  ),
);
const blocks = new Set("p h2 h3 h4 ul ol blockquote figure table hr pre aside".split(" "));
const alone = new Set(["br", "hr", "img"]);

const escaped = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const isLink = (href) => isAddress(href) || /^(mailto:[^\s<>"]+@[^\s<>"]+|tel:[+\d][\d\s().-]*)$/.test(href);
const count = (text) => (/^\d{1,4}$/.test(text ?? "") ? text : "");

/** The attributes that stay, or null when the tag has no use without them. */
function attributesOf(tag, node, change) {
  const get = (name) => (node.getAttribute(name) ?? "").trim();
  const pairs = [];
  if (tag === "a") {
    const href = change.link(get("href"));
    if (!isLink(href)) return null;
    pairs.push(["href", href]);
  }
  if (tag === "img") {
    const src = change.image(get("src"));
    if (!isAddress(src) || src.startsWith("#")) return null;
    pairs.push(["src", src], ["alt", get("alt")], ["loading", "lazy"]);
  }
  if (tag === "td" || tag === "th")
    for (const name of ["colspan", "rowspan"]) if (count(get(name))) pairs.push([name, get(name)]);
  if (tag === "ol" && count(get("start"))) pairs.push(["start", get("start")]);
  if (tag === "aside") pairs.push(["class", "cta"]);
  return pairs.map(([name, value]) => ` ${name}="${escaped(value)}"`).join("");
}

const isEmpty = (html) => !/<img/.test(html) && !html.replace(/<[^>]*>/g, "").trim();

/**
 * Builds the HTML of a post again from only the parts that are allowed, so nothing can run a script or break the page.
 * `link` and `image` can change addresses.
 */
export function cleanHtml(html, { link = (href) => href, image = (src) => src } = {}) {
  const change = { link, image };
  const write = (node, inPre, inCta) => {
    if (node.nodeType === 3) {
      const text = node.text.replace(/\u00a0/g, " ");
      return escaped(inPre ? text : text.replace(/\s+/g, " "));
    }
    if (node.nodeType !== 1) return "";
    const name = (node.rawTagName ?? "").toLowerCase();
    if (dropped.has(name)) return "";
    // A box inside a box becomes one box.
    const isCta = !inCta && /\bcta(-section)?\b/.test(node.getAttribute("class") ?? "");
    let tag = isCta && ["section", "div", "aside"].includes(name) ? "aside" : (renamed[name] ?? name);
    const inside = node.childNodes
      .map((child) => write(child, inPre || tag === "pre", inCta || tag === "aside"))
      .join("");
    if (tag === "aside" && !isCta) return inside;
    // An editor makes a <div> for a new line.
    if (
      tag === "div" &&
      inside.trim() &&
      !/<(p|h[2-4]|[uo]l|li|blockquote|figure|table|hr|pre|aside)\b/.test(inside)
    )
      tag = "p";
    if (!allowed.has(tag)) return inside;
    const attributes = attributesOf(tag, node, change);
    if (attributes === null) return inside;
    if (alone.has(tag)) return `<${tag}${attributes}>`;
    if (isEmpty(inside) && tag !== "td" && tag !== "th") return tag === "p" || blocks.has(tag) ? "" : inside;
    const text =
      blocks.has(tag) || tag === "li" ? inside.trim().replace(/^(<br>\s*)+|(\s*<br>)+$/g, "") : inside;
    return `<${tag}${attributes}>${tag === "aside" && !text.includes("<pre") ? text.replace(/\s+/g, " ") : text}</${tag}>`;
  };
  const root = parse(String(html), { blockTextElements: { script: true, style: true, noscript: true } });
  // Loose text between blocks becomes a paragraph.
  let loose = "";
  const list = [];
  const close = () => {
    if (!isEmpty(loose)) list.push(`<p>${loose.trim()}</p>`);
    loose = "";
  };
  const add = (node) => {
    const name = (node.rawTagName ?? "").toLowerCase();
    const isWrapper = ["html", "body", "main", "article", "section", "div", "span"].includes(name);
    if (
      isWrapper &&
      !/\bcta(-section)?\b/.test(node.getAttribute("class") ?? "") &&
      node.querySelector("p, h1, h2, h3, h4, h5, h6, ul, ol, table, figure, div, blockquote")
    )
      return node.childNodes.forEach(add);
    const text = write(node, false);
    const [, tag] = text.match(/^\s*<(\w+)/) ?? [];
    if (!blocks.has(tag)) loose += text;
    else {
      close();
      list.push(text.trim());
    }
  };
  root.childNodes.forEach(add);
  close();
  return list.filter(Boolean).join("\n");
}

/** Only the words of some HTML. */
export const textOf = (html) =>
  parse(String(html).replace(/<\/(p|h\d|li|td|th|figcaption)>|<br>/g, "$& "))
    .text.replace(/\s+/g, " ")
    .trim();

/** Questions under a "FAQs" heading become rows that open. */
const withQuestions = (html) =>
  html.replace(
    /(<h2>(?:(?!<\/h2>)[\s\S])*(?:\bfaqs?\b|frequently asked)(?:(?!<\/h2>)[\s\S])*<\/h2>)([\s\S]*?)(?=<h2>|<aside|$)/gi,
    (match, heading, rest) =>
      heading +
      rest.replace(
        /<h3>([\s\S]*?)<\/h3>\s*((?:(?!<h[23]>)[\s\S])+)/g,
        (part, question, answer) =>
          `<details class="question"><summary><h3>${question.replace(/^\s*\d+[.)]\s*/, "")}</h3></summary><div>${answer.trim()}</div></details>`,
      ),
  );

/** Adds an id to every main heading of a post, and lists them. */
export function withContents(html) {
  const used = new Set();
  const list = [];
  const text = withQuestions(html).replace(/<h2>([\s\S]*?)<\/h2>/g, (match, inside) => {
    const name = textOf(inside);
    const base = `s-${
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 60) || "part"
    }`;
    let id = base;
    for (let next = 2; used.has(id); next++) id = `${base}-${next}`;
    used.add(id);
    list.push([id, name]);
    return `<h2 id="${id}">${inside}</h2>`;
  });
  return { html: text, contents: list };
}
