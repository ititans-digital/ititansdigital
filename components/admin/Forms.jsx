"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addLeadNote, changePassword, login, setLeadStatus, uploadPicture } from "@/app/admin/actions";

export function LoginForm() {
  const [problem, action, busy] = useActionState(login, "");
  return (
    <form action={action}>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
        />
      </div>
      {problem && (
        <p className="problem" role="alert">
          {problem}
        </p>
      )}
      <button className="main" disabled={busy}>
        {busy ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [reply, action, busy] = useActionState(changePassword, {});
  return (
    <form action={action}>
      {[
        ["current", "Current password", "current-password"],
        ["next", "New password", "new-password"],
        ["again", "New password again", "new-password"],
      ].map(([name, label, fill]) => (
        <div key={name} className="field">
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            type="password"
            autoComplete={fill}
            required
            minLength={name === "current" ? 1 : 12}
          />
        </div>
      ))}
      {reply.error && (
        <p className="problem" role="alert">
          {reply.error}
        </p>
      )}
      {reply.done && <p role="status">Your password is changed. Every other browser was signed out.</p>}
      <button className="main" disabled={busy}>
        {busy ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function StatusPicker({ id, status, statuses }) {
  const router = useRouter();
  const [busy, begin] = useTransition();
  return (
    <select
      aria-label="Status"
      defaultValue={status}
      disabled={busy}
      onChange={(event) =>
        begin(async () => {
          await setLeadStatus(id, event.target.value);
          router.refresh();
        })
      }
    >
      {statuses.map(([key, name]) => (
        <option key={key} value={key}>
          {name}
        </option>
      ))}
    </select>
  );
}

export function NoteForm({ id }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, begin] = useTransition();
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          const reply = await addLeadNote(id, text);
          if (reply.ok) setText("");
          router.refresh();
        });
      }}
    >
      <div className="field">
        <label htmlFor="note">Add a note</label>
        <textarea id="note" rows={3} value={text} onChange={(event) => setText(event.target.value)} />
      </div>
      <button className="main" disabled={busy || !text.trim()}>
        {busy ? "Saving…" : "Save note"}
      </button>
    </form>
  );
}

export function UploadForm() {
  const router = useRouter();
  const formRef = useRef(null);
  const [message, setMessage] = useState(null);
  const [busy, begin] = useTransition();
  return (
    <form
      ref={formRef}
      className="upload"
      onSubmit={(event) => {
        event.preventDefault();
        const file = event.currentTarget.elements.file.files[0];
        if (file?.size > 4 * 1024 * 1024)
          return setMessage({ ok: false, text: "The picture is over 4 MB. Make it smaller first." });
        const data = new FormData(event.currentTarget);
        begin(async () => {
          const reply = await uploadPicture(data);
          setMessage({
            ok: reply.ok,
            text: reply.ok ? `Uploaded: ${reply.address}` : reply.problems.join(" "),
          });
          if (reply.ok) formRef.current.reset();
          router.refresh();
        });
      }}
    >
      <div className="field">
        <label htmlFor="file">Choose a picture, or drop it here (PNG, JPG or WebP, up to 4 MB)</label>
        <input id="file" name="file" type="file" accept="image/png,image/jpeg,image/webp" required />
      </div>
      <button className="main" disabled={busy}>
        {busy ? "Uploading…" : "Upload"}
      </button>
      {message && (
        <p className={message.ok ? "" : "problem"} role="status">
          {message.text}
        </p>
      )}
    </form>
  );
}

export function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="quiet"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Copied" : "Copy address"}
    </button>
  );
}
