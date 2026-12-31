"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

/** Finds posts by their title and topic while you type. `posts` is [address, title, topic]. */
export function PostFinder({ posts, label, example, none }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length
    ? posts
        .filter(([, title, topic]) => words.every((word) => `${title} ${topic}`.toLowerCase().includes(word)))
        .slice(0, 6)
    : [];
  return (
    <div
      className="post-find"
      onKeyDown={(event) => event.key === "Escape" && setQuery("")}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setQuery("")}
    >
      <label htmlFor={id}>{label}</label>
      <div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5" />
        </svg>
        <input
          id={id}
          type="search"
          autoComplete="off"
          placeholder={example}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div role="status">
        {found.length > 0 && (
          <ul>
            {found.map(([href, title, topic]) => (
              <li key={href}>
                <Link href={href} prefetch={false}>
                  {title}
                  {topic && <small>{topic}</small>}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {words.length > 0 && !found.length && <p className="none">{none}</p>}
      </div>
    </div>
  );
}

/**
 * The topics that don't fit beside each other. On a phone it holds every topic, and its button says which one is open.
 * `shown` is how many topics already show beside it on a computer.
 */
export function TopicMenu({ topics, shown, label }) {
  const boxRef = useRef(null);
  useEffect(() => {
    const close = (event) => {
      const box = boxRef.current;
      if (!box?.open) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        box.querySelector("summary").focus();
      } else if (box.contains(event.target)) return;
      box.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const at = topics.findIndex((topic) => topic.isHere);
  const current = topics[Math.max(0, at)];
  return (
    <details ref={boxRef} className={topics.length > shown ? "topic-menu" : "topic-menu only-phone"}>
      <summary className={at >= shown ? "here" : undefined}>
        <span className="on-phone">
          {current.name} <small>{current.count}</small>
        </span>
        <span className="on-computer">
          {at >= shown ? current.name : label} {at >= shown && <small>{current.count}</small>}
        </span>
      </summary>
      <ul>
        {topics.map(({ href, name, count, isHere }, index) => (
          <li key={href} className={index < shown ? "on-phone" : undefined}>
            <Link
              href={href}
              prefetch={false}
              aria-current={isHere ? "page" : undefined}
              onClick={() => {
                boxRef.current.open = false;
              }}
            >
              {name} <small>{count}</small>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** A thin line at the top that shows how much of the post you have read. */
export function ReadingBar() {
  const barRef = useRef(null);
  useEffect(() => {
    const text = document.querySelector(".post-text");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const { top, height } = text.getBoundingClientRect();
      const share = Math.min(1, Math.max(0, (innerHeight * 0.4 - top) / height));
      if (barRef.current) barRef.current.style.transform = `scaleX(${share})`;
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);
  return <div ref={barRef} className="post-bar" aria-hidden="true" />;
}

/** The parts of the post. The part you are reading is marked. On a phone the list starts closed. */
export function Contents({ title, list }) {
  const [at, setAt] = useState("");
  const boxRef = useRef(null);
  useEffect(() => {
    if (matchMedia("(max-width: 960px)").matches) boxRef.current.open = false;
    const headings = list.map(([id]) => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    const look = () => {
      frame = 0;
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < innerHeight * 0.35);
      setAt(passed.at(-1)?.id ?? "");
    };
    const ask = () => {
      frame ||= requestAnimationFrame(look);
    };
    ask();
    addEventListener("scroll", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
    };
  }, [list]);
  return (
    <details ref={boxRef} className="post-contents" open>
      <summary>{title}</summary>
      <ol>
        {list.map(([id, name]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === at ? "location" : undefined}>
              {name}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}

export function CopyLink({ text, done }) {
  const [isCopied, setIsCopied] = useState(false);
  return (
    <button
      type="button"
      className="post-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(location.origin + location.pathname);
        } catch {
          return;
        }
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }}
    >
      <span role="status">{isCopied ? done : text}</span>
    </button>
  );
}
