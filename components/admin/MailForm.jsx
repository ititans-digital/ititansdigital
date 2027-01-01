"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveMail, saveSender } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";

/** Sends a test email through the hosting, which needs no password. */
export function HostingForm({ start, own, to }) {
  const router = useRouter();
  const [sender, setSender] = useState(start);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  return (
    <form
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          setDone("");
          const reply = await saveSender(sender);
          setProblems(reply.problems ?? []);
          if (!reply.ok) return;
          setDone(`Your hosting took the test email to ${to}. Look in the inbox, and in Spam too.`);
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <details>
        <summary>The test email doesn’t arrive</summary>
        <div className="field">
          <label htmlFor="mail-sender">Address that sends</label>
          <p className="hint">
            Leave it empty to use the address of your hosting{own && `, ${own}`}. Or try an email address of this
            website’s own domain.
          </p>
          <input
            id="mail-sender"
            type="email"
            value={sender}
            onChange={(event) => setSender(event.target.value)}
            spellCheck={false}
          />
        </div>
        <p>If that doesn’t help, connect a mailbox below.</p>
      </details>
      <p className="row">
        <button className="main" disabled={busy}>
          {busy ? "Sending a test email…" : "Send a test email"}
        </button>
        <span role="status">{done}</span>
      </p>
    </form>
  );
}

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
        "Password",
        hasPassword
          ? "Saved. Type a new one to replace it."
          : "The password of this mailbox. Only Google needs an app password instead, see below.",
        { type: "password", autoComplete: "new-password", required: !hasPassword },
      )}
      <details>
        <summary>The mailbox is not with Google</summary>
        {field(
          "host",
          "Mail server",
          "Hostinger is smtp.hostinger.com. At SiteGround it is in Site Tools under Email, Accounts, Mail Configuration.",
          { required: true },
        )}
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
