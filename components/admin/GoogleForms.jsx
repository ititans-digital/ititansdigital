"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkInGoogle, connectSearchConsole, saveSpeedKey, testSpeed } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";

/** Sends the key file of a service account to the server. Its content isn't shown again. */
export function KeyFileForm({ again }) {
  const router = useRouter();
  const [problems, setProblems] = useState([]);
  const [busy, begin] = useTransition();
  return (
    <div className="field">
      <Problems list={problems} />
      <label htmlFor="key-file">{again ? "Use another key file" : "Your JSON key file"}</label>
      <p className="hint">The .json file that Google downloaded. It stays on the server and can only read.</p>
      <input
        id="key-file"
        type="file"
        accept=".json,application/json"
        disabled={busy}
        onChange={(event) => {
          const { target } = event;
          const [file] = target.files;
          if (!file) return;
          begin(async () => {
            const reply =
              file.size > 20000
                ? { problems: ["This isn’t the JSON key file. It is too large."] }
                : await connectSearchConsole(await file.text());
            setProblems(reply.problems ?? []);
            target.value = "";
            if (reply.ok) router.refresh();
          });
        }}
      />
      <p role="status">{busy && "Asking Google…"}</p>
    </div>
  );
}

const PageSelect = ({ id, pages, value, onChange }) => (
  <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
    {pages.map(([path, name]) => (
      <option key={path} value={path}>
        {name} ({path})
      </option>
    ))}
  </select>
);

/** Asks Google about one page. */
export function InspectForm({ pages }) {
  const [path, setPath] = useState("/");
  const [reply, setReply] = useState(null);
  const [busy, begin] = useTransition();
  return (
    <>
      <div className="filters">
        <PageSelect id="inspect" pages={pages} value={path} onChange={setPath} />
        <button
          type="button"
          disabled={busy}
          onClick={() => begin(async () => setReply(await checkInGoogle(path)))}
        >
          {busy ? "Asking Google…" : "Check this page"}
        </button>
      </div>
      <div role="status">
        <Problems list={reply?.problems ?? []} />
        {reply?.rows && (
          <table>
            <tbody>
              {reply.rows.map(([name, value]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td className="wide-cell">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

/** Measures one page on a phone and on a computer, at the same time. */
export function SpeedForm({ pages, start }) {
  const router = useRouter();
  const [path, setPath] = useState(start);
  const [problems, setProblems] = useState([]);
  const [busy, begin] = useTransition();
  return (
    <>
      <Problems list={problems} />
      <div className="filters">
        <PageSelect id="speed-page" pages={pages} value={path} onChange={setPath} />
        <button
          type="button"
          className="main"
          disabled={busy}
          onClick={() =>
            begin(async () => {
              const reply = await testSpeed(path);
              setProblems(reply.problems ?? []);
              if (reply.ok) router.push(`/admin/seo/speed?path=${encodeURIComponent(path)}`);
              router.refresh();
            })
          }
        >
          {busy ? "Google is testing, up to a minute…" : "Test this page"}
        </button>
      </div>
    </>
  );
}

export function SpeedKeyForm({ ending }) {
  const router = useRouter();
  const [key, setKey] = useState("");
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  return (
    <form
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          const reply = await saveSpeedKey(key);
          setProblems(reply.problems ?? []);
          setDone(reply.ok ? "Saved." : "");
          if (!reply.ok) return;
          setKey("");
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <div className="field">
        <label htmlFor="speed-key">PageSpeed API key</label>
        <p className="hint">
          {ending
            ? `Saved, ends in ${ending}. Paste a new one to replace it.`
            : "Without a key Google often says no. It is free."}
        </p>
        <input
          id="speed-key"
          type="password"
          autoComplete="new-password"
          value={key}
          onChange={(event) => setKey(event.target.value)}
        />
      </div>
      <p className="row">
        <button disabled={busy || !key.trim()}>{busy ? "Saving…" : "Save the key"}</button>
        <span role="status">{done}</span>
      </p>
    </form>
  );
}
