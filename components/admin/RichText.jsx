"use client";

import { useRef, useState } from "react";
import { PictureInput } from "@/components/admin/PictureInput";

const kinds = [
  ["p", "Normal text"],
  ["h2", "Heading"],
  ["h3", "Small heading"],
  ["h4", "Smallest heading"],
  ["blockquote", "Quote"],
];

const escaped = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Text copied from Word, Google Docs or a website: keeps headings, lists, links and tables, and drops the looks. */
function plainPaste(html) {
  const page = new DOMParser().parseFromString(html, "text/html");
  page
    .querySelectorAll("style, script, meta, link, title, iframe, svg, form")
    .forEach((item) => item.remove());
  for (const item of [...page.body.querySelectorAll("*")]) {
    const isLoose =
      /^(span|font|div|section|article|main|o:p)$/i.test(item.tagName) ||
      (item.tagName === "B" && /weight:\s*normal/.test(item.getAttribute("style") ?? ""));
    if (item.tagName === "IMG" && !/^https?:/.test(item.getAttribute("src") ?? "")) item.remove();
    else if (isLoose) item.replaceWith(...item.childNodes);
    else
      for (const { name } of [...item.attributes])
        if (!["href", "src", "alt", "colspan", "rowspan"].includes(name)) item.removeAttribute(name);
  }
  return page.body.innerHTML.trim();
}

/** The text of a blog post, edited the way it looks. The server cleans the HTML again before it is saved. */
export function RichText({ start, onChange, label }) {
  const boxRef = useRef(null);
  const placeRef = useRef(null);
  const [first] = useState(() => ({ __html: start }));
  const [kind, setKind] = useState("p");
  const [asking, setAsking] = useState("");
  const [address, setAddress] = useState("");
  const [picture, setPicture] = useState({ src: "", alt: "" });
  const [asCode, setAsCode] = useState(null);
  const [problem, setProblem] = useState("");
  const changed = () => onChange(boxRef.current.innerHTML);

  /** Remembers where the cursor is, because the fields under the buttons take it away. */
  const look = () => {
    const selection = getSelection();
    if (!selection.rangeCount || !boxRef.current?.contains(selection.anchorNode)) return;
    placeRef.current = selection.getRangeAt(0).cloneRange();
    let node = selection.anchorNode;
    while (node && node !== boxRef.current && !/^(P|H[2-4]|BLOCKQUOTE)$/.test(node.nodeName))
      node = node.parentNode;
    setKind(node && node !== boxRef.current ? node.nodeName.toLowerCase() : "p");
  };
  const back = () => {
    boxRef.current.focus();
    if (!placeRef.current) return;
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(placeRef.current);
  };
  const run = (command, value) => {
    back();
    document.execCommand(command, false, value);
    look();
    changed();
  };
  const tool = (name, command, value, text = name) => (
    <button
      type="button"
      title={name}
      aria-label={name}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => run(command, value)}
    >
      {text}
    </button>
  );
  const toggle = (name) => {
    setProblem("");
    setAsking(asking === name ? "" : name);
    if (name === "link") {
      const node = placeRef.current?.startContainer;
      const link = (node?.nodeType === 1 ? node : node?.parentElement)?.closest("a");
      setAddress(link && boxRef.current.contains(link) ? link.getAttribute("href") : "");
    }
  };
  const addLink = () => {
    const href = address.trim();
    if (!/^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)\S+$/.test(href) && href !== "/")
      return setProblem("A link starts with / for a page of this website, or with https://.");
    const node = placeRef.current?.startContainer;
    const link = (node?.nodeType === 1 ? node : node?.parentElement)?.closest("a");
    if (link && boxRef.current.contains(link)) {
      link.setAttribute("href", href);
      changed();
    } else if (!placeRef.current || placeRef.current.collapsed)
      run("insertHTML", `<a href="${escaped(href)}">${escaped(href)}</a>`);
    else run("createLink", href);
    setAsking("");
  };
  const addPicture = () => {
    if (!picture.src) return setProblem("Upload or choose a picture first.");
    if (!picture.alt.trim()) return setProblem("Say what the picture shows, for people who can’t see it.");
    run(
      "insertHTML",
      `<figure><img src="${escaped(picture.src)}" alt="${escaped(picture.alt.trim())}"></figure><p><br></p>`,
    );
    setPicture({ src: "", alt: "" });
    setAsking("");
  };
  const showCode = () => {
    if (asCode === null) return setAsCode(boxRef.current.innerHTML);
    boxRef.current.innerHTML = asCode;
    setAsCode(null);
    changed();
  };
  /** Enter in these fields must not save the whole post. */
  const enter = (action) => (event) => {
    if (event.key !== "Enter" || event.target.tagName !== "INPUT") return;
    event.preventDefault();
    action();
  };
  return (
    <div className="rich">
      <div className="rich-tools" role="toolbar" aria-label="Text tools">
        {asCode === null && (
          <>
            <select
              aria-label="Kind of text"
              value={kind}
              onChange={(event) => run("formatBlock", `<${event.target.value}>`)}
            >
              {kinds.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
            {tool("Bold", "bold", undefined, <b>B</b>)}
            {tool("Italic", "italic", undefined, <i>I</i>)}
            {tool("List with dots", "insertUnorderedList", undefined, "• List")}
            {tool("List with numbers", "insertOrderedList", undefined, "1. List")}
            <button type="button" aria-expanded={asking === "link"} onClick={() => toggle("link")}>
              Link
            </button>
            {tool("Remove the link", "unlink", undefined, "Unlink")}
            <button type="button" aria-expanded={asking === "picture"} onClick={() => toggle("picture")}>
              Picture
            </button>
            {tool("Clear the looks", "removeFormat", undefined, "Clear")}
            {tool("Undo", "undo")}
            {tool("Redo", "redo")}
          </>
        )}
        <button type="button" aria-pressed={asCode !== null} onClick={showCode}>
          {asCode === null ? "HTML" : "Back to the text"}
        </button>
      </div>
      {asking === "link" && (
        <div className="rich-ask" onKeyDown={enter(addLink)}>
          <div className="field">
            <label htmlFor="rich-link">Where the link goes</label>
            <p className="hint">Select the words first. Use /plans for a page of this website.</p>
            <input id="rich-link" value={address} onChange={(event) => setAddress(event.target.value)} />
          </div>
          <button type="button" onClick={addLink}>
            Add the link
          </button>
        </div>
      )}
      {asking === "picture" && (
        <div className="rich-ask" onKeyDown={enter(addPicture)}>
          <div className="field">
            <label htmlFor="rich-picture">Picture</label>
            <PictureInput
              id="rich-picture"
              value={picture.src}
              onChange={(src) => setPicture((prev) => ({ ...prev, src }))}
            />
          </div>
          <div className="field">
            <label htmlFor="rich-alt">What it shows</label>
            <input
              id="rich-alt"
              value={picture.alt}
              onChange={(event) => setPicture((prev) => ({ ...prev, alt: event.target.value }))}
            />
          </div>
          <button type="button" onClick={addPicture}>
            Put it in the text
          </button>
        </div>
      )}
      {problem && (
        <p className="problem" role="alert">
          {problem}
        </p>
      )}
      <div
        ref={boxRef}
        className="rich-text"
        hidden={asCode !== null}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        dangerouslySetInnerHTML={first}
        onFocus={() => document.execCommand("defaultParagraphSeparator", false, "p")}
        onInput={changed}
        onKeyUp={look}
        onMouseUp={look}
        onBlur={look}
        onPaste={(event) => {
          const html = event.clipboardData.getData("text/html");
          if (!html) return;
          event.preventDefault();
          document.execCommand("insertHTML", false, plainPaste(html));
          changed();
        }}
      />
      {asCode !== null && (
        <textarea
          className="code"
          aria-label={`${label}, as HTML`}
          value={asCode}
          rows={20}
          onChange={(event) => {
            setAsCode(event.target.value);
            onChange(event.target.value);
          }}
        />
      )}
    </div>
  );
}
