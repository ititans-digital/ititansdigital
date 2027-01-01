"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveMail } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";

/** Connects the mailbox that sends the alerts. It is only saved after a test email went out. */
export function MailForm({ start, hasPassword, to }) {
  const router = useRouter();
  const [form, setForm] = useState({ ...start, password: "" });
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  const field = (name, label, hint, props) => (
    <div className="field">
      <label htmlFor={`mail-${name}`}>{label}</label>
      <p className="hint">{hint}</p>
      <input
        id={`mail-${name}`}
        value={form[name]}
        onChange={(event) => setForm({ ...form, [name]: event.target.value })}
        spellCheck={false}
        {...props}
      />
    </div>
  );
  return (
    <form
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          setDone("");
          const reply = await saveMail(form);
          setProblems(reply.problems ?? []);
          if (!reply.ok) return;
          setForm({ ...form, password: "" });
          setDone(`Saved. We sent a test email to ${to}.`);
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      {field("user", "Email address that sends", "Such as grow@ititans.com. It can be the one that gets the alerts.", {
        type: "email",
        required: true,
        autoComplete: "off",
      })}
      {field(
        "password",
        "App password",
        hasPassword
          ? "Saved. Paste a new one to replace it."
          : "16 letters from Google, not the normal password. See below how to get it.",
        { type: "password", autoComplete: "new-password", required: !hasPassword },
      )}
      <details>
        <summary>The mailbox is not with Google</summary>
        {field("host", "Mail server", "Google is smtp.gmail.com. Hostinger is smtp.hostinger.com.", { required: true })}
        {field("port", "Port", "465 or 587.", { inputMode: "numeric", required: true })}
      </details>
      <p className="row">
        <button className="main" disabled={busy}>
          {busy ? "Sending a test email…" : "Save and send a test email"}
        </button>
        <span role="status">{done}</span>
      </p>
    </form>
  );
}
