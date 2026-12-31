"use client";

import { useEffect, useState, useTransition } from "react";
import { databaseProgress, leaveDatabase, startDatabase, testDatabase } from "@/app/admin/database-actions";
import { ask } from "@/components/admin/ask";
import { Icon } from "@/components/admin/Icon";
import { Problems } from "@/components/admin/SaveBar";

/** Shows how far the copying is, and opens the screen again when it is done. */
function Progress({ onStop }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    let stopped = false;
    let timer;
    const look = async () => {
      const next = await databaseProgress().catch(() => null);
      if (stopped) return;
      if (next) setNow(next);
      if (next?.problem) return onStop([next.problem, "Nothing was changed. You can try again."]);
      if (next?.ready) return window.location.reload();
      timer = setTimeout(look, 700);
    };
    look();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [onStop]);
  const share = now?.total ? now.done / now.total : 0;
  return (
    <div role="status" className="moving">
      <p>
        <strong>{now?.text || "Connecting"}</strong>
        {now?.total > 0 && ` ${now.done} of ${now.total}`}
      </p>
      <div className="meter">
        <i style={{ transform: `scaleX(${share})` }} />
      </div>
      <p className="hint">Keep this page open. With a slow connection this can take a few minutes.</p>
    </div>
  );
}

const fields = [
  ["host", "Host name", "srv123.hstgr.io", "In Hostinger it is under External connections."],
  ["name", "Database name", "u123456789_website", "The full name, with the u123456789_ part."],
  ["user", "Username", "u123456789_admin", "Also with the u123456789_ part."],
];

export function DatabaseForm() {
  const [form, setForm] = useState({ host: "", name: "", user: "", password: "", port: "3306" });
  const [found, setFound] = useState(null);
  const [problems, setProblems] = useState([]);
  const [isMoving, setIsMoving] = useState(false);
  const [busy, begin] = useTransition();
  const stop = useState(() => (list) => {
    setIsMoving(false);
    setProblems(list);
  })[0];
  const set = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setFound(null);
  };
  const move = async (how) => {
    if (how === "copy" && found.hasData) {
      const isSure = await ask(
        "Replace everything that is in the database with the website of this computer? This can’t be undone.",
        "Yes, replace it",
        true,
      );
      if (!isSure) return;
    }
    const reply = await startDatabase(form, how);
    setProblems(reply.problems ?? []);
    if (reply.ok) setIsMoving(true);
  };
  if (isMoving) return <Progress onStop={stop} />;
  return (
    <form
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          const reply = await testDatabase(form);
          setProblems(reply.problems ?? []);
          setFound(reply.found ?? null);
        });
      }}
    >
      <Problems list={problems} />
      <div className="form-grid">
        {fields.map(([name, label, example, hint]) => (
          <div key={name} className="field">
            <label htmlFor={`db-${name}`}>{label}</label>
            <input
              id={`db-${name}`}
              name={name}
              value={form[name]}
              onChange={set}
              placeholder={example}
              spellCheck={false}
              required
            />
            <p className="hint">{hint}</p>
          </div>
        ))}
        <div className="field">
          <label htmlFor="db-password">Password</label>
          <input
            id="db-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set}
            required
          />
          <p className="hint">The one you chose for the database. It stays on this computer.</p>
        </div>
      </div>
      <details>
        <summary>The port is not 3306</summary>
        <div className="field">
          <label htmlFor="db-port">Port</label>
          <input id="db-port" name="port" inputMode="numeric" value={form.port} onChange={set} />
        </div>
      </details>
      {!found && (
        <button className="main" disabled={busy}>
          {busy ? "Connecting…" : "Connect and test"}
        </button>
      )}
      {found && (
        <div className="found" role="status">
          <p>
            <Icon name="check" size={20} /> <strong>The connection works.</strong>
            {!found.secure &&
              !/^(localhost|127\.0\.0\.1)$/.test(form.host) &&
              " This server doesn’t encrypt the connection, so move the data from a network you trust."}
          </p>
          {found.hasData ? (
            <>
              <p>
                There is a website in this database already: {found.posts} posts, {found.leads} leads and{" "}
                {found.files} pictures and videos.
              </p>
              <div className="actions">
                <button type="button" className="main" onClick={() => move("keep")}>
                  Use what is in the database
                </button>
                <button type="button" className="danger" onClick={() => move("copy")}>
                  Replace it with this computer
                </button>
              </div>
            </>
          ) : (
            <>
              <p>The database is empty. Everything here is copied to it. Your files stay as a spare copy.</p>
              <button type="button" className="main" onClick={() => move("copy")}>
                Move my website to the database
              </button>
            </>
          )}
        </div>
      )}
    </form>
  );
}

export function LeaveDatabase() {
  const [isMoving, setIsMoving] = useState(false);
  const [problems, setProblems] = useState([]);
  const stop = useState(() => (list) => {
    setIsMoving(false);
    setProblems(list);
  })[0];
  if (isMoving) return <Progress onStop={stop} />;
  return (
    <>
      <Problems list={problems} />
      <button
        type="button"
        className="danger"
        onClick={async () => {
          if (
            !(await ask(
              "Stop using the database on this computer? Everything is first copied back to files. The database itself stays as it is.",
              "Yes, stop using it",
              true,
            ))
          )
            return;
          const reply = await leaveDatabase();
          setProblems(reply.problems ?? []);
          if (reply.ok) setIsMoving(true);
        }}
      >
        Stop using the database
      </button>
    </>
  );
}
