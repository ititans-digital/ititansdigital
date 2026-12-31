"use client";

import { useEffect, useRef, useState } from "react";
import { headingStyle } from "@/lib/headings";
import { Icon } from "@/components/admin/Icon";

const tidy = (text) => text.replace(/\s+/g, " ").trim();

/** Finds a text on the page in the preview. Words in braces, such as {who}, match anything. */
function findText(page, text) {
  const wanted = tidy(text);
  if (wanted.length < 3) return null;
  const pattern = new RegExp(`^${wanted.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\w+\}/g, ".+")}$`);
  const walker = page.createTreeWalker(page.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (pattern.test(tidy(node.data)) && node.parentElement.getClientRects().length) return node;
  }
  return null;
}

/** The live website beside a form. Choosing a field shows its text on the page, and the other way around. */
export function WithPreview({ src, linked, children }) {
  const formRef = useRef(null);
  const paneRef = useRef(null);
  const frameRef = useRef(null);
  const spotRef = useRef(null);
  // Heading options changed while the preview was loading
  const waitingRef = useRef(new Set());
  const [isWide, setIsWide] = useState(false);
  const [look, setLook] = useState("phone");
  const [pane, setPane] = useState([0, 0]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1240px)");
    const check = () => setIsWide(query.matches);
    check();
    query.addEventListener("change", check);
    return () => query.removeEventListener("change", check);
  }, []);

  useEffect(() => {
    if (!isWide || !src) return;
    const reload = () => frameRef.current?.contentWindow.location.reload();
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setPane([contentRect.width, contentRect.height]),
    );
    observer.observe(paneRef.current);
    window.addEventListener("website-saved", reload);
    return () => {
      observer.disconnect();
      window.removeEventListener("website-saved", reload);
    };
  }, [isWide, src]);

  const show = (target) => {
    // The options of a heading belong to the text above them.
    const field = target.dataset.heading
      ? target.closest(".heading-field").querySelector("input, textarea")
      : target;
    if (!field) return;
    const page = frameRef.current?.contentDocument;
    // A page that is still loading would put its own text back.
    if (!linked || page?.readyState !== "complete" || !/^(INPUT|TEXTAREA)$/.test(field.tagName)) return;
    if (spotRef.current) spotRef.current.box.style.outline = "";
    const node = findText(page, field.value);
    spotRef.current = node && { node, box: node.parentElement, live: !field.value.includes("{") };
    if (!node) return;
    const { box } = spotRef.current;
    box.style.outline = "3px solid #6ec1e4";
    box.style.outlineOffset = "4px";
    const view = frameRef.current.contentWindow;
    const { top, height } = box.getBoundingClientRect();
    if (top < 80 || top + height > view.innerHeight - 40)
      view.scrollTo({ top: view.scrollY + top - view.innerHeight / 3, behavior: "instant" });
  };

  const showHeading = (target) => {
    if (frameRef.current?.contentDocument?.readyState !== "complete") {
      waitingRef.current.add(target);
      return;
    }
    show(target);
    const { heading } = target.dataset;
    const box = spotRef.current?.node.parentElement?.closest("h1, h2, h3, h4, h5, h6, [data-as]");
    if (box && heading !== "level")
      Object.assign(
        box.style,
        { [heading === "size" ? "fontSize" : "textAlign"]: "" },
        headingStyle({ [heading]: target.value }),
      );
  };

  /** A click on a text in the preview opens its field, and never leaves the page. */
  const listen = () => {
    if (!linked) return;
    const waiting = [...waitingRef.current];
    waitingRef.current.clear();
    waiting.filter((target) => target.isConnected).forEach(showHeading);
    frameRef.current.contentDocument?.addEventListener(
      "click",
      (event) => {
        const text = tidy(event.target.textContent ?? "");
        const field = [...formRef.current.querySelectorAll("input, textarea")]
          .filter(({ value }) => tidy(value).length > 2 && text.includes(tidy(value)))
          .sort((a, b) => b.value.length - a.value.length)[0];
        if (field || event.target.closest("a[href]")) {
          event.preventDefault();
          event.stopPropagation();
        }
        if (!field) return;
        for (let box = field.closest("details"); box; box = box.parentElement.closest("details"))
          box.open = true;
        field.scrollIntoView({ block: "center" });
        field.focus({ preventScroll: true });
      },
      true,
    );
  };

  const width = look === "phone" ? 390 : 1280;
  const scale = pane[0] ? Math.min(1, pane[0] / width) : 1;
  return (
    <div className={src ? "edit-and-see" : "edit-only"}>
      <div
        ref={formRef}
        className="edit"
        onFocus={(event) => show(event.target)}
        onInput={({ target }) => {
          if (target.dataset.heading) {
            showHeading(target);
            return;
          }
          const spot = spotRef.current;
          if (spot?.live && target.value.trim()) spot.node.data = target.value;
        }}
      >
        {children}
      </div>
      {isWide && src && (
        <aside className="see" aria-label="Preview of the website">
          <div className="see-bar">
            <strong>Preview</strong>
            <span className="choose">
              {[
                ["phone", "phone", "Phone"],
                ["screen", "screen", "Computer"],
              ].map(([key, icon, name]) => (
                <button key={key} type="button" aria-pressed={look === key} onClick={() => setLook(key)}>
                  <Icon name={icon} size={16} /> {name}
                </button>
              ))}
            </span>
            <a className="icon-button" href={src} target="_blank" rel="noreferrer" aria-label="Open the page">
              <Icon name="open" />
            </a>
          </div>
          <div ref={paneRef} className="see-page">
            <iframe
              ref={frameRef}
              src={src}
              title="Preview of the website"
              onLoad={listen}
              style={{ width, height: pane[1] / scale, transform: `scale(${scale})` }}
            />
          </div>
          <p className="hint">
            {linked
              ? "Click a text in the preview to change it. Visitors see it after you save."
              : "The preview changes after you save."}
          </p>
        </aside>
      )}
    </div>
  );
}
