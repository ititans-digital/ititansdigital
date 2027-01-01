"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveForm } from "@/app/admin/actions";
import { Icon } from "@/components/admin/Icon";
import { Problems, SaveBar, useLeaveWarning, websiteSaved } from "@/components/admin/SaveBar";
import { freeTools, kinds, mostOwnFields } from "@/lib/forms";
import { labelOf } from "@/lib/words-admin";

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** A label, a hint and a box to type in. `children` gets the id for the label. */
function Box({ label, hint, children }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <p className="hint">{hint}</p>}
      {children(id)}
    </div>
  );
}

const Text = ({ label, hint, value, onChange, long, ...rest }) => (
  <Box label={label} hint={hint}>
    {(id) => {
      const props = { id, value, onChange: (event) => onChange(event.target.value), ...rest };
      return long ? <textarea rows={2} {...props} /> : <input type="text" {...props} />;
    }}
  </Box>
);

const Check = ({ label, hint, ...rest }) => (
  <div className="field">
    <label className="check">
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
    {hint && <p className="hint">{hint}</p>}
  </div>
);

/** One choice of two. */
const Pick = ({ name, legend, options, value, onPick }) => (
  <fieldset className="choices pair-of">
    <legend>{legend}</legend>
    {options.map(([id, text, about]) => (
      <div key={id} className="choice">
        <label>
          <input type="radio" name={name} checked={value === id} onChange={() => onPick(id)} />
          {text}
        </label>
        {about && <small>{about}</small>}
      </div>
    ))}
  </fieldset>
);

/** A list of short values, such as email addresses or days, with Add and Remove. */
function Rows({ value, onChange, type, label, add, example }) {
  return (
    <>
      {value.map((item, index) => (
        <div key={index} className="line">
          <input
            type={type}
            value={item}
            placeholder={example}
            autoComplete="off"
            aria-label={`${label} ${index + 1}`}
            // A new, empty row is ready to type in.
            autoFocus={item === ""}
            onChange={(event) => onChange(value.map((entry, at) => (at === index ? event.target.value : entry)))}
          />
          <button
            type="button"
            className="danger"
            aria-label={`Remove ${item || `${label} ${index + 1}`}`}
            onClick={() => onChange(value.filter((entry, at) => at !== index))}
          >
            <Icon name="trash" size={16} /> Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])}>
        <Icon name="plus" size={16} /> {add}
      </button>
    </>
  );
}

/** One field of the form. It opens like a card, and a new one starts open. */
function FieldCard({ field, isFixed, note, startOpen, isFirst, isLast, onChange, onMove, onRemove }) {
  const [open] = useState(startOpen);
  const name = field.label || "New field";
  const change = (key) => (value) => onChange({ ...field, [key]: value });
  const tag = isFixed ? "Always on" : !field.show ? "Hidden" : field.required ? "Required" : "Optional";
  return (
    <div className="card-row">
      <details className="card-item" open={open}>
        <summary>
          <Icon name="next" size={16} />
          <span>
            {name}
            <span className="tag">{tag}</span>
          </span>
        </summary>
        <div className="card-body">
          <Text
            label={field.kind === "tick" ? "Text beside the box" : "Name or question"}
            value={field.label}
            onChange={change("label")}
            autoFocus={startOpen}
          />
          {field.kind && (
            <Box label="Kind of answer">
              {(id) => (
                <select id={id} value={field.kind} onChange={(event) => change("kind")(event.target.value)}>
                  {kinds.map(([kind, text]) => (
                    <option key={kind} value={kind}>
                      {text}
                    </option>
                  ))}
                </select>
              )}
            </Box>
          )}
          {field.kind === "choice" && (
            <Text
              long
              label="Choices"
              hint="One on each line."
              value={field.choices}
              onChange={change("choices")}
            />
          )}
          <Text
            label="Help text"
            hint="Shows small beside the name. You can leave it empty."
            value={field.help}
            onChange={change("help")}
          />
          {isFixed ? (
            <p className="hint">This form can’t work without this field, so it always shows.</p>
          ) : (
            <>
              <Check
                label="Show this field"
                checked={field.show}
                onChange={(event) => change("show")(event.target.checked)}
              />
              {field.show && (
                <Check
                  label={field.kind === "tick" ? "People must tick it" : "People must fill it in"}
                  hint={note}
                  checked={field.required}
                  onChange={(event) => change("required")(event.target.checked)}
                />
              )}
            </>
          )}
        </div>
      </details>
      <span className="list-tools">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => onMove(-1)}
          aria-label={`Move ${name} up`}
          title="Move up"
        >
          <Icon name="up" size={16} />
        </button>
        <button
          type="button"
          disabled={isLast}
          onClick={() => onMove(1)}
          aria-label={`Move ${name} down`}
          title="Move down"
        >
          <Icon name="down" size={16} />
        </button>
        {field.kind && (
          <button type="button" onClick={onRemove} aria-label={`Remove ${name}`} title="Remove">
            <Icon name="trash" size={16} />
          </button>
        )}
      </span>
    </div>
  );
}

const clock = (hour) => (hour < 12 ? `${hour} AM` : `${hour - 12} PM`);
const hours = Array.from({ length: 25 }, (_, hour) => [
  hour,
  { 0: "12 AM (midnight)", 12: "12 PM (noon)", 24: "12 AM (midnight)" }[hour] ?? clock(hour),
]);

const Hour = ({ label, value, onChange }) => (
  <Box label={label}>
    {(id) => (
      <select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {!hours.some(([hour]) => hour === value) && <option value={value}>{value}</option>}
        {hours.map(([hour, text]) => (
          <option key={hour} value={hour}>
            {text}
          </option>
        ))}
      </select>
    )}
  </Box>
);

/** Calendly, or the calendar of the website with its hours. */
function BookingPanel({ booking, onChange, isCalendly, onPick }) {
  const change = (key) => (value) => onChange({ ...booking, [key]: value });
  return (
    <section className="panel">
      <h2>Calendar</h2>
      <Pick
        name="calendar"
        legend="Where people pick a time"
        value={isCalendly ? "calendly" : "own"}
        onPick={(value) => onPick(value === "calendly")}
        options={[
          ["calendly", "Calendly", "Your Calendly page, shown on the website."],
          ["own", "Our own calendar", "Times from the hours you set here."],
        ]}
      />
      {isCalendly ? (
        <Text
          label={labelOf("calendly")}
          hint="Copy it from Calendly. It looks like https://calendly.com/your-name/meeting."
          type="url"
          value={booking.calendly}
          onChange={change("calendly")}
        />
      ) : (
        <>
          <div className="form-grid">
            <Hour label="First call at (Central time)" value={booking.openHour} onChange={change("openHour")} />
            <Hour label="Calls end by (Central time)" value={booking.closeHour} onChange={change("closeHour")} />
            <Text
              label={labelOf("minutes")}
              type="number"
              min="10"
              max="240"
              value={booking.minutes}
              onChange={change("minutes")}
            />
            <Text label={labelOf("repName")} value={booking.repName} onChange={change("repName")} />
          </div>
          <fieldset>
            <legend>{labelOf("closedDates")}</legend>
            <Rows
              type="date"
              label="Closed day"
              add="Add a closed day"
              value={booking.closedDates}
              onChange={change("closedDates")}
            />
          </fieldset>
        </>
      )}
    </section>
  );
}

/** Everything about one form: who gets its emails, its fields and how it looks. */
export function FormSettings({
  id,
  start,
  original,
  always,
  usual,
  versions: startVersions,
  booking: startBooking,
  usualCalendly,
  view,
}) {
  const router = useRouter();
  /** A form without emails of its own shows the usual ones, so there is always a list to add to. */
  const open = (form) => ({ ...form, emails: form.emails.length ? form.emails : usual });
  const [form, setForm] = useState(() => open(start));
  const [booking, setBooking] = useState(startBooking);
  const [isCalendly, setCalendly] = useState(!!startBooking?.calendly);
  const [saved, setSaved] = useState({ form, booking });
  const [versions, setVersions] = useState(startVersions);
  const [added, setAdded] = useState("");
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  /** An empty Calendly address means our own calendar. */
  const calendar = booking && { ...booking, calendly: isCalendly ? booking.calendly : "" };
  const needsAddress = isCalendly && !booking.calendly.trim();
  const dirty = needsAddress || !same({ form, booking: calendar }, saved);
  useLeaveWarning(dirty);
  const change = (key) => (value) => setForm({ ...form, [key]: value });
  const { fields } = form;
  const changeField = (at, next) => change("fields")(fields.map((item, index) => (index === at ? next : item)));
  const move = (at, by) => {
    const next = [...fields];
    [next[at], next[at + by]] = [next[at + by], next[at]];
    change("fields")(next);
  };
  const pickCalendar = (on) => {
    setCalendly(on);
    if (on && !booking.calendly) setBooking({ ...booking, calendly: usualCalendly });
  };
  const save = () =>
    begin(async () => {
      setDone("");
      const reply = needsAddress
        ? { ok: false, problems: ["Enter your Calendly address, or choose our own calendar."] }
        : await saveForm(id, form, versions, calendar && { ...calendar, minutes: Number(calendar.minutes) });
      setProblems(reply.problems ?? []);
      if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
      const next = open(reply.form);
      setForm(next);
      setBooking(reply.booking);
      setSaved({ form: next, booking: reply.booking });
      setVersions(reply.versions);
      setAdded("");
      setDone("Saved. The website is up to date.");
      websiteSaved();
      router.refresh();
    });
  const isUsual = same(form.emails, usual);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <Problems list={problems} />
      {booking && (
        <BookingPanel booking={booking} onChange={setBooking} isCalendly={isCalendly} onPick={pickCalendar} />
      )}
      <section className="panel">
        <h2>Emails</h2>
        <Check
          label={booking ? "Email us when someone books a call" : "Email us when someone sends this form"}
          hint={form.alerts ? undefined : "Off. It is still saved under Leads."}
          checked={form.alerts}
          onChange={(event) => change("alerts")(event.target.checked)}
        />
        {form.alerts && (
          <>
            <fieldset>
              <legend>Who gets the email</legend>
              <p className="hint">
                {isUsual
                  ? "These are the usual addresses. Add or remove one, and only this form changes."
                  : "Only for this form."}
              </p>
              <Rows
                type="email"
                label="Email address"
                add="Add an email"
                example="name@company.com"
                value={form.emails}
                onChange={change("emails")}
              />
            </fieldset>
            <Text
              label="Subject of the email"
              hint={
                "{name} is the name of the visitor and {form} the name of this form." +
                (id === "order" ? " {order} is the order number." : "")
              }
              value={form.subject}
              onChange={change("subject")}
            />
          </>
        )}
      </section>
      <section className="panel">
        <h2>Fields</h2>
        <p className="hint">
          {booking && isCalendly
            ? "Calendly asks its own questions: change those there. These fields only show with our own calendar."
            : "Open a field to rename, hide or require it. Use the arrows to change the order."}
        </p>
        {fields.map((field, at) => (
          <FieldCard
            key={field.id}
            field={field}
            isFixed={always.includes(field.id)}
            note={
              field.id === "phone" && freeTools.includes(id)
                ? "When this is off, people are asked for it in a step of its own after the form."
                : undefined
            }
            startOpen={field.id === added}
            isFirst={at === 0}
            isLast={at === fields.length - 1}
            onChange={(next) => changeField(at, next)}
            onMove={(by) => move(at, by)}
            onRemove={() => change("fields")(fields.filter((item) => item !== field))}
          />
        ))}
        {fields.filter(({ kind }) => kind).length < mostOwnFields && (
          <button
            type="button"
            onClick={() => {
              const key = `own-${Math.random().toString(36).slice(2, 10).padEnd(4, "0")}`;
              setAdded(key);
              change("fields")([
                ...fields,
                { id: key, kind: "text", label: "", help: "", show: true, required: false, choices: "" },
              ]);
            }}
          >
            <Icon name="plus" size={16} /> Add a field
          </button>
        )}
      </section>
      <section className="panel">
        <h2>Format</h2>
        <Text
          label="Name of this form"
          hint="Shows here in the dashboard and in the emails. Visitors don’t see it."
          value={form.name}
          onChange={change("name")}
        />
        <Text label="Heading" value={form.heading} onChange={change("heading")} />
        <Text
          label="Text under the heading"
          hint="You can leave it empty."
          long
          value={form.intro}
          onChange={change("intro")}
        />
        <Pick
          name="columns"
          legend="Layout of the fields"
          value={form.columns}
          onPick={change("columns")}
          options={[
            ["1", "One under the other"],
            ["2", "Two side by side", "Where there is room."],
          ]}
        />
        {"button" in form && <Text label="Button" value={form.button} onChange={change("button")} />}
        {"thanks" in form && (
          <Text label="Message after sending" long value={form.thanks} onChange={change("thanks")} />
        )}
      </section>
      <SaveBar busy={busy} dirty={dirty} done={done} view={view}>
        {!same(form, open(original)) && (
          <button type="button" disabled={busy} onClick={() => setForm(open(original))}>
            Use the original form
          </button>
        )}
      </SaveBar>
    </form>
  );
}
