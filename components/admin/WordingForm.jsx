"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSection } from "@/app/admin/actions";
import { Problems, SaveBar, useLeaveWarning } from "@/components/admin/SaveBar";

export function WordingForm({ list, saved: start, version: startVersion, find }) {
  const router = useRouter();
  const [saved, setSaved] = useState(() => Object.fromEntries(start));
  const [words, setWords] = useState(saved);
  const [version, setVersion] = useState(startVersion);
  const [query, setQuery] = useState(find);
  const [place, setPlace] = useState(list[0][0]);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  const isChanged = (from) => (words[from] ?? from) !== from;
  const changed = Object.keys(words).filter(isChanged);
  const dirty =
    JSON.stringify(changed.map((from) => [from, words[from]])) !== JSON.stringify(Object.entries(saved));
  useLeaveWarning(dirty);
  const wanted = query.trim().toLowerCase();
  const matches = (from) => `${from} ${words[from] ?? ""}`.toLowerCase().includes(wanted);
  const shown = wanted
    ? list.map(([name, texts]) => [name, texts.filter(matches)]).filter(([, texts]) => texts.length)
    : list.filter(([name]) => name === place);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          const rows = changed.map((from) => [from, words[from].trim()]);
          const reply = await saveSection("wording", rows, version);
          setProblems(reply.problems ?? []);
          setDone(reply.ok ? "Saved. The website is up to date." : "");
          if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
          const next = Object.fromEntries(rows);
          setSaved(next);
          setWords(next);
          setVersion(reply.version);
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <div className="filters">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a word, label or button"
          aria-label="Find a word, label or button"
        />
        <select
          aria-label="Place"
          value={place}
          disabled={!!wanted}
          onChange={(event) => setPlace(event.target.value)}
        >
          {list.map(([name, texts]) => (
            <option key={name} value={name}>
              {name} ({texts.length})
            </option>
          ))}
        </select>
      </div>
      {shown.map(([name, texts]) => (
        <section key={name} className="panel">
          <h2>{name}</h2>
          <p className="word-heads" aria-hidden="true">
            <span>Original</span>
            <span>On the website</span>
          </p>
          {texts.map((from) => (
            <label key={from} className={isChanged(from) ? "word-row changed" : "word-row"}>
              <span>{from}</span>
              {from.length > 60 ? (
                <textarea
                  rows={Math.min(5, Math.ceil(from.length / 48))}
                  value={words[from] ?? from}
                  onChange={(event) => setWords({ ...words, [from]: event.target.value })}
                />
              ) : (
                <input
                  type="text"
                  value={words[from] ?? from}
                  onChange={(event) => setWords({ ...words, [from]: event.target.value })}
                />
              )}
            </label>
          ))}
        </section>
      ))}
      {!shown.length && (
        <p className="panel">
          Nothing matches “{query}”. The text of the pages themselves is under All pages.
        </p>
      )}
      <SaveBar busy={busy} dirty={dirty} done={done || `${changed.length} changed`}>
        {changed.length > 0 && (
          <button type="button" onClick={() => setWords({})}>
            Use all the original words
          </button>
        )}
      </SaveBar>
    </form>
  );
}
