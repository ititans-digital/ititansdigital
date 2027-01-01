/** @jsxImportSource @/lib/wording */
"use client";

import { Field } from "@/components/Fields";
import { useSiteData } from "@/components/SiteData";
import { choicesOf } from "@/lib/form-check";

/** What a visitor fills in, before they start. Answers to fields from the dashboard go in `extra`. */
export const nobody = {
  name: "",
  email: "",
  phone: "",
  company: "",
  zip: "",
  message: "",
  textConsent: false,
  website: "",
  extra: {},
};

/** Fields, heading and button of one form, as set under Forms in the dashboard. */
export const useForm = (id) => useSiteData().forms[id];

export const hasField = (form, id) => form.fields.some((item) => item.id === id);

const inputs = {
  name: { autoComplete: "name" },
  email: { type: "email", autoComplete: "email" },
  phone: { type: "tel", autoComplete: "tel" },
  company: { autoComplete: "organization" },
  zip: { inputMode: "numeric", autoComplete: "postal-code", maxLength: 5 },
};

/** All fields of a form, in the order of the dashboard. `set` gets only what changed. */
export function FormFields({ form, person, set, skip }) {
  const fields = form.fields
    .filter(({ id }) => id !== skip)
    .map((item) => {
      const { id, kind, label, help, required } = item;
      const change = (value) => set(kind ? { extra: { ...person.extra, [id]: value } } : { [id]: value });
      const shared = { name: id, required };
      if (kind === "tick")
        return (
          <label key={id} className="agree">
            <input
              {...shared}
              type="checkbox"
              checked={person.extra[id] === true}
              onChange={(event) => change(event.target.checked)}
            />
            <span>
              {label}
              {help && <small> {help}</small>}
            </span>
          </label>
        );
      const value = (kind ? person.extra[id] : person[id]) ?? "";
      const text = { ...shared, value, onChange: (event) => change(event.target.value) };
      const isLong = kind === "long" || id === "message";
      const note = required ? help : help ? <>(optional) {help}</> : "(optional)";
      return (
        <div key={id} className={isLong ? "whole" : undefined}>
          <Field label={label} note={note}>
            {isLong ? (
              <textarea rows={4} {...text} />
            ) : kind === "choice" ? (
              <select {...text}>
                <option value="">Choose one</option>
                {choicesOf(item).map((choice) => (
                  <option key={choice}>{choice}</option>
                ))}
              </select>
            ) : (
              <input
                {...inputs[id]}
                {...text}
                onChange={(event) =>
                  change(id === "zip" ? event.target.value.replace(/\D/g, "") : event.target.value)
                }
              />
            )}
          </Field>
        </div>
      );
    });
  return <div className={form.columns === "2" ? "form-fields beside" : "form-fields"}>{fields}</div>;
}
