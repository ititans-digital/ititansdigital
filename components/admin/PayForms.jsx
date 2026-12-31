"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveCrm } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";
import { ask } from "@/components/admin/ask";

export function CrmForm({ on, ending, fromServer }) {
  const router = useRouter();
  const [choice, setChoice] = useState(on);
  const [key, setKey] = useState("");
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  return (
    <form
      autoComplete="off"
      onSubmit={async (event) => {
        event.preventDefault();
        const question = "Turn on online payments? Customers will pay with real cards.";
        if (choice && !on && !(await ask(question, "Yes, turn on"))) return;
        begin(async () => {
          setDone("");
          const reply = await saveCrm(choice, key);
          setProblems(reply.problems ?? []);
          if (!reply.ok) return;
          setKey("");
          setDone("Saved. The website is up to date.");
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <div className="field">
        <label htmlFor="crm-key">CRM API key</label>
        <p className="hint">
          {ending
            ? `Saved${fromServer ? " on the server" : ""}, ends in ${ending}. Paste a new one to replace it.`
            : "iTitans sends it to you privately. It starts with itw_."}
        </p>
        <input
          id="crm-key"
          type="password"
          autoComplete="new-password"
          value={key}
          onChange={(event) => setKey(event.target.value)}
        />
      </div>
      <div className="field">
        <label className="check">
          <input type="checkbox" checked={choice} onChange={(event) => setChoice(event.target.checked)} />
          <span>Customers pay online</span>
        </label>
        <p className="hint">
          On: a customer who places an order goes straight to the iTitans payment page. Off: orders are saved
          here, and nobody can pay.
        </p>
      </div>
      <p className="row">
        <button className="main" disabled={busy}>
          {busy ? "Checking with the CRM…" : "Save"}
        </button>
        <span role="status">{done}</span>
      </p>
    </form>
  );
}

export function CopyButton({ text, children }) {
  const [label, setLabel] = useState("");
  return (
    <button
      type="button"
      className="quiet"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setLabel("Copied");
          setTimeout(() => setLabel(""), 2000);
        } catch {
          // Browsers only allow copying on https and localhost.
          window.prompt("Copy this link:", text);
        }
      }}
    >
      {label || children}
    </button>
  );
}
