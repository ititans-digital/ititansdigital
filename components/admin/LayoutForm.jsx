"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSection } from "@/app/admin/actions";
import { Icon } from "@/components/admin/Icon";
import { Problems, SaveBar, useLeaveWarning, websiteSaved } from "@/components/admin/SaveBar";

/** Order of the sections of one page, and which of them show. */
export function LayoutForm({ page, layouts, original, names, version: startVersion, view }) {
  const router = useRouter();
  const [rows, setRows] = useState(layouts[page]);
  const [saved, setSaved] = useState(rows);
  const [version, setVersion] = useState(startVersion);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  const isSame = (list) => JSON.stringify(rows) === JSON.stringify(list);
  const dirty = !isSame(saved);
  useLeaveWarning(dirty);
  const move = (at, by) => {
    const next = [...rows];
    [next[at], next[at + by]] = [next[at + by], next[at]];
    setRows(next);
  };
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          const reply = await saveSection("layouts", { ...layouts, [page]: rows }, version);
          setProblems(reply.problems ?? []);
          setDone(reply.ok ? "Saved. The website is up to date." : "");
          if (!reply.ok) return;
          setSaved(rows);
          setVersion(reply.version);
          websiteSaved();
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <ol className="layout-rows">
        {rows.map(([id, shown], at) => (
          <li key={id} className={shown ? "" : "off"}>
            <label className="switch">
              <input
                type="checkbox"
                role="switch"
                checked={shown}
                onChange={(event) =>
                  setRows(rows.map((row) => (row[0] === id ? [id, event.target.checked] : row)))
                }
              />
              <span>{names[id]}</span>
            </label>
            {!shown && <span className="tag">Hidden</span>}
            <span className="list-tools">
              <button
                type="button"
                disabled={!at}
                onClick={() => move(at, -1)}
                aria-label={`Move ${names[id]} up`}
              >
                <Icon name="up" size={16} />
              </button>
              <button
                type="button"
                disabled={at === rows.length - 1}
                onClick={() => move(at, 1)}
                aria-label={`Move ${names[id]} down`}
              >
                <Icon name="down" size={16} />
              </button>
            </span>
          </li>
        ))}
      </ol>
      <SaveBar busy={busy} dirty={dirty} done={done} view={view}>
        {!isSame(original) && (
          <button type="button" onClick={() => setRows(original)}>
            Use the original order
          </button>
        )}
      </SaveBar>
    </form>
  );
}
