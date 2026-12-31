"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/admin/Icon";
import { mayLeave } from "@/components/admin/ask";

/** Jumps to any screen, page or list item: [address, name, where]. */
export function Finder({ list }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const press = (event) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      inputRef.current.focus();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, []);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rank = ([, name]) => (name.toLowerCase().startsWith(words[0]) ? 0 : 1);
  const found = words.length
    ? [
        ...list
          .filter(([, name, place]) => words.every((word) => `${name} ${place}`.toLowerCase().includes(word)))
          .sort((a, b) => rank(a) - rank(b))
          .slice(0, 8),
        [
          `/admin/content?q=${encodeURIComponent(query.trim())}`,
          `Find “${query.trim()}” in the text of the website`,
          "",
        ],
      ]
    : [];
  const go = async (href) => {
    setQuery("");
    setOpen(false);
    inputRef.current.blur();
    if (await mayLeave()) router.push(href);
  };
  const isShown = open && found.length > 0;
  return (
    <div
      className="finder"
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <Icon name="search" />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-label="Search the dashboard"
        aria-expanded={isShown}
        aria-controls="finder-list"
        aria-activedescendant={isShown ? `finder-${at}` : undefined}
        autoComplete="off"
        placeholder="Search screens, pages and text"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setAt(0);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") return setOpen(false);
          if (event.key === "Enter" && found[at]) return go(found[at][0]);
          const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
          if (!by || !found.length) return;
          event.preventDefault();
          setAt((at + by + found.length) % found.length);
        }}
      />
      <kbd aria-hidden="true">Ctrl K</kbd>
      {isShown && (
        <ul id="finder-list" role="listbox" aria-label="Results">
          {found.map(([href, name, place], index) => (
            <li
              key={href}
              id={`finder-${index}`}
              role="option"
              aria-selected={index === at}
              onMouseEnter={() => setAt(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => go(href)}
            >
              {name}
              {place && <small>{place}</small>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
