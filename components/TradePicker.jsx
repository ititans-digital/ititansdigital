/** @jsxImportSource @/lib/wording */
"use client";

import { Fragment, useId, useMemo, useRef, useState } from "react";
import { Choices } from "@/components/Fields";
import { findTrades } from "@/lib/trade-search";

const commonTrades = ["plumbing", "hvac", "roofing", "electrical", "dentists", "personal-injury-lawyers"];

const tradeGroups = [
  ["home", "Home services"],
  ["legal", "Lawyers"],
  ["health", "Health care"],
  ["money", "Real estate and finance"],
  ["auto", "Auto care"],
  ["beauty", "Beauty"],
  ["wellness", "Wellness and fitness"],
  ["learning", "Classes and tutoring"],
  ["care", "Pets and family care"],
  ["food", "Food and drink"],
  ["other", "Other"],
];

/** A search field for the kind of business. It also understands words like “fix AC”. */
export function TradeSelect({ settings, value, onPick, label = "Kind of business" }) {
  const id = useId();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(null);
  const [at, setAt] = useState(0);
  const { trades } = settings;
  const picked = trades.find((item) => item.id === value);
  const other = trades.find((item) => item.id === "other");
  const query = (typed ?? "").trim();
  const found = useMemo(() => (query ? findTrades(trades, query) : []), [trades, query]);
  let shown = [];
  if (open)
    shown = query
      ? [...found, ...(other ? [other] : [])]
      : tradeGroups.flatMap(([group]) => trades.filter((item) => item.group === group));
  const pick = (item) => {
    onPick(item.id);
    setTyped(null);
    setOpen(false);
    inputRef.current?.blur();
  };
  const press = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return setOpen(true);
      const next = Math.max(0, Math.min(shown.length - 1, at + (event.key === "ArrowDown" ? 1 : -1)));
      setAt(next);
      listRef.current?.querySelector(`[data-n="${next}"]`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (shown[at] && (query || at)) pick(shown[at]);
    } else if (event.key === "Escape") {
      setOpen(false);
      setTyped(null);
    }
  };
  const groupTitle = (item, index) =>
    query || item.group === shown[index - 1]?.group
      ? ""
      : tradeGroups.find(([group]) => group === item.group)?.[1];
  return (
    <div className="field combo">
      <label htmlFor={id}>{label}</label>
      <div className="cbox">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5" />
        </svg>
        <input
          id={id}
          ref={inputRef}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-l`}
          aria-autocomplete="list"
          aria-activedescendant={open && shown[at] ? `${id}-${at}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-id={value ?? ""}
          placeholder={picked && open ? picked.name : "Type it, like “fix AC”"}
          value={typed ?? (open ? "" : (picked?.name ?? ""))}
          onFocus={() => {
            setOpen(true);
            setAt(0);
          }}
          onClick={() => setOpen(true)}
          onBlur={() => {
            setOpen(false);
            setTyped(null);
          }}
          onChange={(event) => {
            setTyped(event.target.value);
            setAt(0);
            setOpen(true);
            if (listRef.current) listRef.current.scrollTop = 0;
          }}
          onKeyDown={press}
        />
        <svg
          className="chev"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M5 9l7 7 7-7" />
        </svg>
      </div>
      {open && (
        <div className="clist" id={`${id}-l`} role="listbox" aria-label={label} ref={listRef}>
          {query && !found.length && (
            <p className="none">We didn’t find “{query}”. Try another word, or choose “Something else”.</p>
          )}
          {shown.map((item, index) => {
            const title = groupTitle(item, index);
            return (
              <Fragment key={item.id}>
                {title && <p className="grp">{title}</p>}
                <div
                  id={`${id}-${index}`}
                  data-n={index}
                  data-trade={item.id}
                  role="option"
                  aria-selected={item.id === value}
                  className={index === at && (query || at) ? "copt at" : "copt"}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => pick(item)}
                  onMouseMove={() => index !== at && setAt(index)}
                >
                  {item.name}
                  {item.id === value && <b aria-hidden="true">✓</b>}
                </div>
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function TradePicker({ settings, value, onPick }) {
  const common = commonTrades
    .map((item) => settings.trades.find((entry) => entry.id === item))
    .filter((item) => !!item);
  return (
    <>
      <Choices
        label="Common kinds of business"
        look="two"
        options={common.map((item) => [item.id, item.name])}
        value={value}
        onPick={onPick}
      />
      <TradeSelect
        settings={settings}
        label="Or find yours"
        value={value && !commonTrades.includes(value) ? value : ""}
        onPick={onPick}
      />
    </>
  );
}
