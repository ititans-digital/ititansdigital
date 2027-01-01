/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import { Trap } from "@/components/Fields";
import { FormFields, nobody, useForm } from "@/components/FormFields";
import { sendLead } from "@/lib/api";
import { readVisitor } from "@/lib/visitor";

export function ContactForm() {
  const form = useForm("contact");
  const [person, setPerson] = useState(nobody);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const saved = readVisitor();
    setPerson((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
  }, []);
  return status === "sent" ? (
    <p role="status" style={{ fontSize: 20 }}>
      <strong>{form.thanks}</strong>
    </p>
  ) : (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("busy");
        setError("");
        const reply = await sendLead({ type: "contact", ...person });
        reply.ok ? setStatus("sent") : (setStatus(""), setError(reply.error ?? ""));
      }}
    >
      {form.heading && <h3>{form.heading}</h3>}
      {form.intro && <p style={{ marginTop: 6 }}>{form.intro}</p>}
      <FormFields form={form} person={person} set={(changes) => setPerson({ ...person, ...changes })} />
      <Trap set={(value) => setPerson({ ...person, website: value })} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <p style={{ marginTop: 20 }}>
        <button className="btn solid" disabled={status === "busy"}>
          {status === "busy" ? "Sending…" : form.button}
        </button>
      </p>
    </form>
  );
}
