"use client";

import { useEffect, useRef } from "react";
import { mayLeave, setUnsaved } from "@/components/admin/ask";

/** Tells the preview beside a form that the website changed. */
export const websiteSaved = () => window.dispatchEvent(new Event("website-saved"));

/** Warns before leaving a page with changes that aren't saved. */
export function useLeaveWarning(on) {
  const passRef = useRef(false);
  useEffect(() => {
    setUnsaved(on);
    if (!on) return;
    const warn = (event) => event.preventDefault();
    const click = async (event) => {
      const link = event.target.closest?.("a[href]");
      if (passRef.current || !link || link.target || link.hash || link.hasAttribute("download")) return;
      event.preventDefault();
      event.stopPropagation();
      if (!(await mayLeave())) return;
      passRef.current = true;
      window.removeEventListener("beforeunload", warn);
      link.click();
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", click, true);
    return () => {
      setUnsaved(false);
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", click, true);
    };
  }, [on]);
}

/** Stays at the bottom of the screen: what is saved, and the button to save. */
export const SaveBar = ({
  busy,
  dirty,
  ready = dirty,
  done,
  idle = "Everything is saved.",
  text = "Save changes",
  view,
  children,
}) => (
  <div className={dirty ? "save-bar dirty" : "save-bar"}>
    <span role="status">{dirty ? "You have changes that aren’t saved." : done || idle}</span>
    {children}
    {view && (
      <a className="button" href={view} target="_blank" rel="noreferrer">
        View page
      </a>
    )}
    <button className="main" disabled={busy || !ready}>
      {busy ? "Saving…" : text}
    </button>
  </div>
);

export const Problems = ({ list }) =>
  list.length > 0 && (
    <div className="problems" role="alert">
      <strong>Not saved. Please fix this first:</strong>
      <ul>
        {list.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
