"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/** Opens on hover with a mouse, and with its button for keyboard and touch. `link` is the menu link itself. */
export function ServicesMenu({ name, link, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const timer = useRef(null);
  const show = (next, wait = 0) => {
    clearTimeout(timer.current);
    if (wait) timer.current = setTimeout(() => setOpen(next), wait);
    else setOpen(next);
  };
  useEffect(() => show(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const press = (event) => {
      if (event.key !== "Escape") return;
      if (boxRef.current.contains(document.activeElement)) buttonRef.current.focus();
      show(false);
    };
    const click = (event) => !boxRef.current.contains(event.target) && show(false);
    document.addEventListener("keydown", press);
    document.addEventListener("pointerdown", click);
    return () => {
      document.removeEventListener("keydown", press);
      document.removeEventListener("pointerdown", click);
    };
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div
      ref={boxRef}
      className={open ? "drop open" : "drop"}
      onPointerEnter={(event) => event.pointerType === "mouse" && show(true, 80)}
      onPointerLeave={(event) => event.pointerType === "mouse" && show(false, 200)}
      onBlur={(event) =>
        event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && show(false)
      }
    >
      {link}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        aria-label={name}
        onClick={() => show(!open)}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 5l4 4 4-4" />
        </svg>
      </button>
      {/* A click on a link closes it, also when the visitor is already on that page. */}
      <div
        id="services-menu"
        className="drop-panel"
        onClick={(event) => event.target.closest("a") && show(false)}
      >
        {children}
      </div>
    </div>
  );
}
