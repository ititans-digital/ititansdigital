"use client";

import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { resetSection, saveItem, saveSection } from "@/app/admin/actions";
import { DesignSample } from "@/components/admin/DesignSample";
import { HeadingLook, MainHeadingNote } from "@/components/admin/HeadingLook";
import { Icon } from "@/components/admin/Icon";
import { PictureInput } from "@/components/admin/PictureInput";
import { Problems, SaveBar, useLeaveWarning, websiteSaved } from "@/components/admin/SaveBar";
import { ask } from "@/components/admin/ask";
import { emptyItem } from "@/lib/conform";
import { design } from "@/lib/design";
import { groupsOf, kindsOf } from "@/lib/editor-groups";
import { otherHeadings } from "@/lib/headings";
import { headingsOf } from "@/lib/text-headings";
import { hints, labelOf } from "@/lib/words-admin";

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Names of the cells in rows such as [question, answer]. */
const cellNames = (key) =>
  ({
    menu: ["Address", "Name"],
    tools: ["Address", "Name"],
    company: ["Address", "Name"],
    items: ["Feature", "Starts in"],
    steps: ["Title", "Text"],
    faq: ["Question", "Answer"],
    metaTags: ["Name", "Content"],
  })[key] ?? null;

const ownName = (item) =>
  Array.isArray(item)
    ? item.find((cell) => typeof cell === "string" && cell)
    : item &&
      typeof item === "object" &&
      (item.client || item.name || item.nav || item.title || item.heading || item.from || item.id);

const nameOf = (item, index) => ownName(item) || `Item ${index + 1}`;

/** One item of a list. It starts open when it is new or alone, then stays as the reader left it. */
function Card({ name, startOpen, tools, children }) {
  const [open] = useState(startOpen);
  return (
    <div className="card-row">
      <details className="card-item" open={open}>
        <summary>
          <Icon name="next" size={16} />
          <span>{name}</span>
        </summary>
        <div className="card-body">{children}</div>
      </details>
      {tools}
    </div>
  );
}

function ListTools({ index, count, onMove, onRemove, fixed, name }) {
  if (fixed) return null;
  return (
    <span className="list-tools">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        aria-label={`Move ${name} up`}
        title="Move up"
      >
        <Icon name="up" size={16} />
      </button>
      <button
        type="button"
        disabled={index === count - 1}
        onClick={() => onMove(1)}
        aria-label={`Move ${name} down`}
        title="Move down"
      >
        <Icon name="down" size={16} />
      </button>
      <button type="button" onClick={onRemove} aria-label={`Remove ${name}`} title="Remove">
        <Icon name="trash" size={16} />
      </button>
    </span>
  );
}

function List({ name, value, original, onChange, context }) {
  const fixed = !!original?.[0]?.id && !context.growing;
  const change = (index, item) => onChange(value.map((entry, at) => (at === index ? item : entry)));
  const move = (index, by) => {
    const next = [...value];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    onChange(next);
  };
  const example = original?.length ? original : value;
  const isText = typeof (example[0] ?? emptyItem(example, name)) === "string";
  return (
    <fieldset className="list">
      <legend>{context.kinds?.[name] ? "List" : labelOf(name)}</legend>
      {hints[name] && <p className="hint">{hints[name]}</p>}
      {!value.length && <p className="hint">Nothing here yet.</p>}
      {value.map((item, index) => {
        const tools = (
          <ListTools
            index={index}
            count={value.length}
            fixed={fixed}
            name={nameOf(item, index)}
            onMove={(by) => move(index, by)}
            onRemove={() => onChange(value.filter((entry, at) => at !== index))}
          />
        );
        if (isText)
          return (
            <div key={index} className="line">
              <TextInput
                name={name}
                inList
                value={item}
                label={`${labelOf(name)} ${index + 1}`}
                onChange={(next) => change(index, next)}
                context={context}
              />
              {tools}
            </div>
          );
        if (Array.isArray(item)) {
          const names =
            cellNames(name) ??
            (/faq|common|owner|calculator|booking|qualify|home|legal|health|money|auto|beauty|wellness|learning|care|other|food/.test(
              name,
            )
              ? ["Question", "Answer"]
              : null);
          const cells = item.map((cell, at) => (
            <Field
              key={at}
              name={`${name}.${at}`}
              label={names?.[at] ?? `Part ${at + 1}`}
              value={cell}
              original={undefined}
              onChange={(next) =>
                change(
                  index,
                  item.map((entry, spot) => (spot === at ? next : entry)),
                )
              }
              context={context}
            />
          ));
          // Short pairs, such as a link and its name, sit in one row. Longer ones open like a card.
          return shortPairs.has(name) ? (
            <div key={index} className="pair">
              {cells}
              {tools}
            </div>
          ) : (
            <Card key={index} name={nameOf(item, index)} startOpen={!ownName(item)} tools={tools}>
              {cells}
            </Card>
          );
        }
        return (
          <Card
            key={item.id || index}
            name={nameOf(item, index)}
            startOpen={value.length === 1 || !ownName(item)}
            tools={tools}
          >
            <Group
              value={item}
              original={fixed ? original[index] : undefined}
              onChange={(next) => change(index, next)}
              context={context}
            />
          </Card>
        );
      })}
      {!fixed && (
        <button
          type="button"
          className="quiet"
          onClick={() => onChange([...value, emptyItem(example, name)])}
        >
          + Add
        </button>
      )}
    </fieldset>
  );
}

const shortPairs = new Set(["menu", "tools", "company", "items", "metaTags"]);

const longFields = new Set([
  "intro",
  "busy",
  "what",
  "gain",
  "text",
  "description",
  "fit",
  "before",
  "result",
  "when",
  "yes",
  "no",
  "extra",
  "robotsExtra",
  "line",
  "terms",
  "css",
]);
const pictureFields = new Set([
  "logo",
  "logoLight",
  "icon",
  "appleIcon",
  "picture",
  "pictureSmall",
  "dashboard",
  "dashboardSmall",
  "poster",
  "shareImage",
]);
const colorFields = new Set(Object.keys(design.colors));
const dateFields = new Set(["start", "end", "costsUpdated"]);

/** A text box, or a list of choices where only some answers make sense. */
function TextInput({ name, value, label, onChange, context, inList, id }) {
  const choices = context.choices[inList ? `${name}[]` : name];
  const props = {
    id,
    value,
    "aria-label": id ? undefined : label,
    onChange: (event) => onChange(event.target.value),
  };
  if (choices)
    return (
      <select {...props}>
        {!choices.some(([key]) => key === value) && <option value={value}>{value || "Choose…"}</option>}
        {choices.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    );
  if (pictureFields.has(name)) return <PictureInput {...props} onChange={onChange} />;
  if (colorFields.has(name))
    return (
      <span className="color">
        <input
          type="color"
          aria-label={`Pick: ${label}`}
          value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
          onChange={props.onChange}
        />
        <input type="text" {...props} />
      </span>
    );
  if (dateFields.has(name) || name === "closedDates") return <input type="date" {...props} />;
  if (
    longFields.has(name) ||
    value.length > 70 ||
    value.includes("\n") ||
    (/\.1$/.test(name) && !shortPairs.has(name.slice(0, -2)))
  )
    return <textarea rows={Math.min(8, Math.max(2, Math.ceil(value.length / 75)))} {...props} />;
  return <input type="text" {...props} />;
}

function Field({ name, label: given, value, original, onChange, context }) {
  const kind = context.kinds?.[name];
  const label = given ?? kind ?? labelOf(name === "phone" && context.choices.phone ? "phoneDrawing" : name);
  const id = useId();
  if (Array.isArray(value)) return <List {...{ name, value, original, onChange, context }} />;
  if (value && typeof value === "object")
    return (
      <fieldset>
        <legend>{label}</legend>
        {hints[name] && <p className="hint">{hints[name]}</p>}
        <Group {...{ value, original, onChange, context }} />
      </fieldset>
    );
  const changed = original !== undefined && !same(value, original);
  const originalText = context.choices[name]?.find(([key]) => key === original)?.[1] ?? original;
  const undo = changed && (
    <button type="button" className="undo" onClick={() => onChange(original)}>
      <span className="tag">Edited</span>
      Use the original
      {typeof originalText === "string" && originalText && originalText.length < 60
        ? `: “${originalText}”`
        : ""}
    </button>
  );
  if (typeof value === "boolean")
    return (
      <div className="field">
        <label className="check">
          <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} />
          <span>{label}</span>
        </label>
        {hints[name] && <p className="hint">{hints[name]}</p>}
        {undo}
      </div>
    );
  const locked = name === "id" && !context.isNew;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {kind && typeof original === "string" && <span className="unseen">: {original.slice(0, 64)}</span>}
      </label>
      {hints[name] && <p className="hint">{hints[name]}</p>}
      {locked ? (
        <input id={id} value={value} readOnly />
      ) : typeof value === "string" ? (
        <TextInput {...{ name, value, label, onChange, context, id }} />
      ) : context.choices[name] ? (
        <select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
          {context.choices[name].map(([key, text]) => (
            <option key={key} value={key}>
              {text}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type="number"
          step="any"
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value === "" ? null : Number(event.target.value))}
        />
      )}
      {undo}
    </div>
  );
}

function Group({ value, original, onChange, context }) {
  return Object.keys(value).map((key) => (
    <Field
      key={key}
      name={key}
      value={value[key]}
      original={original?.[key]}
      onChange={(next) => onChange({ ...value, [key]: next })}
      context={context}
    />
  ));
}

/**
 * Edits any section. The form is built from the shape of the value,
 * so new text added in the code shows up here by itself.
 */
export function Editor({
  section,
  value: start,
  original,
  version: startVersion,
  choices = {},
  view,
  item,
  isNew,
  isText,
  isPage,
  find = "",
  isChanged,
  fields,
}) {
  const router = useRouter();
  const [value, setValue] = useState(start);
  const [saved, setSaved] = useState(start);
  const [version, setVersion] = useState(startVersion);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [search, setSearch] = useState(find);
  const [onlyHeadings, setOnlyHeadings] = useState(false);
  const [busy, begin] = useTransition();
  const page = isText ? section.slice(5) : "";
  const headings = headingsOf(page);
  const levelOf = Object.fromEntries(headings);
  const others = otherHeadings[page] ?? {};
  const dirty = !same(value, saved);
  useLeaveWarning(dirty);
  const context = {
    choices,
    isNew,
    kinds: isText ? kindsOf(section) : undefined,
    growing: section === "stories",
  };
  const save = () =>
    begin(async () => {
      setDone("");
      const reply =
        item || isNew
          ? await saveItem(section, isNew ? null : item, value, version)
          : await saveSection(section, value, version);
      setProblems(reply.problems ?? []);
      if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
      const next = reply.value ?? value;
      setValue(next);
      setSaved(next);
      setVersion(reply.version);
      setDone("Saved. The website is up to date.");
      websiteSaved();
      if (isNew) router.replace(`/admin/content/${section}?item=${reply.id}`);
      else router.refresh();
    });
  const reset = async () => {
    const question = "Put this whole screen back to the original? You can undo this under History.";
    if (!(await ask(question, "Yes, put it back"))) return;
    begin(async () => {
      const reply = await resetSection(section);
      if (!reply.ok) return setProblems(reply.problems);
      setValue(original);
      setSaved(original);
      setVersion(reply.version);
      setProblems([]);
      setDone("Back to the original.");
      websiteSaved();
      router.refresh();
    });
  };
  const query = search.trim().toLowerCase();
  const only =
    fields || onlyHeadings || (query && !Array.isArray(value))
      ? (key) =>
          (!fields || fields.includes(key)) &&
          (!onlyHeadings || !!levelOf[key]) &&
          (!query || JSON.stringify([key, value[key], others[key]]).toLowerCase().includes(query))
      : undefined;
  const shown = Array.isArray(value)
    ? []
    : groupsOf(section, value)
        .map(([title, keys, about]) => [title, only ? keys.filter(only) : keys, about])
        .filter(([, keys]) => keys.length);
  /** A list or a group of fields has its own title. */
  const isWhole = (keys) => keys.length === 1 && value[keys[0]] && typeof value[keys[0]] === "object";
  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <Problems list={problems} />
      {section === "design" && <DesignSample design={value} />}
      {isPage && <MainHeadingNote headings={headings} looks={value.headings} />}
      {headings.length > 1 && (
        <label className="check only-headings">
          <input
            type="checkbox"
            checked={onlyHeadings}
            onChange={(event) => setOnlyHeadings(event.target.checked)}
          />
          <span>Show only headings</span>
        </label>
      )}
      {isText && Object.keys(value).length > 8 && (
        <input
          type="search"
          className="find"
          aria-label="Find text on this page"
          placeholder="Find text on this page"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      )}
      {isText && /\{\w+\}/.test(JSON.stringify(value)) && (
        <p className="hint">
          Words in braces, such as {"{who}"} or {"{amount}"}, are filled in by the website. Keep them.
        </p>
      )}
      {Array.isArray(value) ? (
        <section className="panel">
          <List
            name={section}
            value={value}
            original={original}
            onChange={setValue}
            context={{ ...context, growing: section === "redirects" }}
          />
        </section>
      ) : (
        shown.map(([title, keys, about]) => (
          <section key={title + keys[0]} className="panel">
            {title && !isWhole(keys) && <h2>{title}</h2>}
            {about && <p className="hint">{about}</p>}
            {keys.map((key) => {
              const field = key in value && (
                <Field
                  key={key}
                  name={key}
                  value={value[key]}
                  original={isNew ? undefined : original?.[key]}
                  onChange={(next) => setValue({ ...value, [key]: next })}
                  context={context}
                />
              );
              if (!levelOf[key]) return field;
              return (
                <div key={key} className="heading-field">
                  {field || (
                    <p>
                      <strong>{others[key]}</strong>
                    </p>
                  )}
                  <HeadingLook
                    name={others[key] ?? value[key]}
                    original={levelOf[key]}
                    look={value.headings?.[key]}
                    onChange={(look) => {
                      const { [key]: before, ...rest } = value.headings ?? {};
                      setValue({
                        ...value,
                        headings: Object.keys(look).length ? { ...rest, [key]: look } : rest,
                      });
                    }}
                  />
                </div>
              );
            })}
          </section>
        ))
      )}
      {only && !shown.length && (
        <p className="panel">{query ? `No text matches “${search}”.` : "Nothing to show."}</p>
      )}
      <SaveBar
        busy={busy}
        dirty={dirty}
        ready={dirty || isNew}
        idle={isNew ? "Fill in the form, then add it." : undefined}
        done={done}
        text={isNew ? "Add it" : undefined}
        view={view}
      >
        {!item && !isNew && isChanged && (
          <button type="button" disabled={busy} onClick={reset}>
            Back to the original
          </button>
        )}
      </SaveBar>
    </form>
  );
}
