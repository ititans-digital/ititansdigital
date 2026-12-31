/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import { Field, Trap } from "@/components/Fields";
import { sendLead } from "@/lib/api";
import { readVisitor } from "@/lib/visitor";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const saved = readVisitor();
    setForm((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
  }, []);
  return status === "sent" ? (
    <p role="status" style={{ fontSize: 20 }}>
      <strong>Thanks. We have your message and will reply in business hours.</strong>
    </p>
  ) : (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("busy");
        setError("");
        const reply = await sendLead({ type: "contact", ...form });
        reply.ok ? setStatus("sent") : (setStatus(""), setError(reply.error ?? ""));
      }}
    >
      <Field label="Your name">
        <input
          required
          autoComplete="name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
      </Field>
      <Field label="Email">
        <input
          required
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
      </Field>
      <Field label="Phone" note="(optional)">
        <input
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
      </Field>
      <Field label="How can we help?">
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
        />
      </Field>
      <Trap set={(value) => setForm({ ...form, website: value })} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <p style={{ marginTop: 20 }}>
        <button className="btn solid" disabled={status === "busy"}>
          {status === "busy" ? "Sending…" : "Send message"}
        </button>
      </p>
    </form>
  );
}
