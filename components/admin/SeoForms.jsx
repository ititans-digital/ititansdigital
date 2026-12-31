"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { changeAddress, savePages } from "@/app/admin/actions";
import { Problems, SaveBar, useLeaveWarning } from "@/components/admin/SaveBar";
import { ask } from "@/components/admin/ask";

export function AddressForm({ path }) {
  const router = useRouter();
  const start = path.slice(0, path.lastIndexOf("/") + 1);
  const [name, setName] = useState(path.slice(start.length));
  const [problems, setProblems] = useState([]);
  const [busy, begin] = useTransition();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        const question = `Move this page to ${start}${name.trim()}? The old address will send visitors there.`;
        if (!(await ask(question, "Yes, move it"))) return;
        begin(async () => {
          const reply = await changeAddress(path, name);
          setProblems(reply.problems ?? []);
          if (reply.ok) router.replace(`/admin/seo/page?path=${encodeURIComponent(reply.path)}`);
        });
      }}
    >
      <Problems list={problems} />
      <div className="field">
        <label htmlFor="address">Part after {start}</label>
        <p className="hint">
          Change it only for a good reason: Google needs some weeks to follow. Visitors on the old address are
          sent to the new one by themselves.
        </p>
        <input id="address" value={name} onChange={(event) => setName(event.target.value)} />
      </div>
      <button className="quiet" disabled={busy || !name.trim() || name === path.slice(start.length)}>
        {busy ? "Moving…" : "Change the address"}
      </button>
    </form>
  );
}

/** Titles, descriptions and search phrases of many pages in one table. */
export function BulkEditor({ pages }) {
  const router = useRouter();
  const [edits, setEdits] = useState({});
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  const rows = pages.flatMap((page) => {
    const changed = Object.entries(edits[page.path] ?? {}).filter(([key, text]) => text !== page[key]);
    return changed.length ? [{ path: page.path, ...Object.fromEntries(changed) }] : [];
  });
  useLeaveWarning(rows.length > 0);
  const set = (path, key) => (event) =>
    setEdits({ ...edits, [path]: { ...edits[path], [key]: event.target.value } });
  const count = (text, from, to) => (
    <span className={text.length < from || text.length > to ? "count off" : "count"}>
      {text.length} of {from} to {to}
    </span>
  );
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          setDone("");
          const reply = await savePages(rows);
          setProblems(reply.problems ?? []);
          if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
          setDone(`Saved ${rows.length} ${rows.length === 1 ? "page" : "pages"}. The website is up to date.`);
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      {pages.map((page) => {
        const value = (key) => edits[page.path]?.[key] ?? page[key];
        return (
          <fieldset key={page.path} className="panel bulk">
            <legend className="unseen">{page.label}</legend>
            <p>
              <a href={`/admin/seo/page?path=${encodeURIComponent(page.path)}`}>{page.label}</a>{" "}
              <small>{page.path}</small>
            </p>
            <label>
              <span>Title {count(value("title").trim() || page.defaultTitle, 30, 60)}</span>
              <input
                value={value("title")}
                placeholder={page.defaultTitle}
                onChange={set(page.path, "title")}
              />
            </label>
            <label>
              <span>Search phrase</span>
              <input value={value("keyword")} onChange={set(page.path, "keyword")} />
            </label>
            <label className="whole">
              <span>
                Description {count(value("description").trim() || page.defaultDescription, 70, 160)}
              </span>
              <textarea
                rows={2}
                value={value("description")}
                placeholder={page.defaultDescription}
                onChange={set(page.path, "description")}
              />
            </label>
          </fieldset>
        );
      })}
      <SaveBar
        busy={busy}
        dirty={rows.length > 0}
        done={done}
        text={rows.length ? `Save ${rows.length} ${rows.length === 1 ? "page" : "pages"}` : "Save"}
      />
    </form>
  );
}
