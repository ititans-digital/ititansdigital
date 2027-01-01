"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { beginImport, deletePost, importState, savePost } from "@/app/admin/blog-actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { PictureInput } from "@/components/admin/PictureInput";
import { RichText } from "@/components/admin/RichText";
import { Problems, SaveBar, useLeaveWarning } from "@/components/admin/SaveBar";

const Count = ({ text, from, to }) => (
  <span className={text.length < from || text.length > to ? "count off" : "count"}>
    {text.length} characters. Aim for {from} to {to}.
  </span>
);

const toAddress = (text) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-$/, "");

/** Writes a new post or changes one. */
export function PostEditor({ post, topics, siteUrl, state, justSaved }) {
  const router = useRouter();
  const [form, setForm] = useState(post);
  const [saved, setSaved] = useState(post);
  const [topic, setTopic] = useState("");
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState(justSaved ?? "");
  const [modified, setModified] = useState(post.modified);
  const [busy, begin] = useTransition();
  const { id } = post;
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  useLeaveWarning(dirty);
  const put = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));
  const set = (key) => (event) => put(key)(event.target.value);
  const all = [...new Set([...topics, ...form.categories])];
  const addTopic = () => {
    const name = topic.trim();
    if (name && !form.categories.includes(name)) put("categories")([...form.categories, name]);
    setTopic("");
  };
  const field = (key, name, hint, input) => (
    <div className="field">
      <label htmlFor={key}>{name}</label>
      {hint && <p className="hint">{hint}</p>}
      {input ?? <input id={key} value={form[key]} onChange={set(key)} />}
    </div>
  );
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        begin(async () => {
          setDone("");
          const reply = await savePost(id, form, modified);
          setProblems(reply.problems ?? []);
          if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
          setSaved(form);
          setModified(reply.modified);
          setDone(form.draft ? "Saved as a draft." : "Saved. The website is up to date.");
          if (id) router.refresh();
          else router.replace(`/admin/blog/edit?post=${reply.id}&saved=1`);
        });
      }}
    >
      <Problems list={problems} />
      <div className="wide-and-side post-form">
        <div>
          <section className="panel">
            {field("title", "Title")}
            {field(
              "slug",
              "Address",
              `${siteUrl}/blog/${form.slug || toAddress(form.title) || "…"}`,
              <input
                id="slug"
                value={form.slug}
                placeholder={toAddress(form.title)}
                onChange={set("slug")}
              />,
            )}
            <div className="field">
              <span className="label">Text</span>
              <p className="hint">
                To add a picture, copy it, click in the text and press Ctrl+V. Click a picture to say what it
                shows.
              </p>
              <RichText start={post.html} onChange={put("html")} label="Text of the post" />
            </div>
          </section>
          <section className="panel">
            <h2>How it looks in Google</h2>
            {field(
              "seoTitle",
              "Title in Google",
              "Leave it empty to use the title of the post.",
              <>
                <input
                  id="seoTitle"
                  value={form.seoTitle}
                  placeholder={form.title}
                  onChange={set("seoTitle")}
                />
                <Count text={form.seoTitle || form.title} from={30} to={60} />
              </>,
            )}
            {field(
              "description",
              "Description in Google",
              "Leave it empty to use the start of the post.",
              <>
                <textarea id="description" rows={3} value={form.description} onChange={set("description")} />
                {form.description && <Count text={form.description} from={70} to={160} />}
              </>,
            )}
          </section>
        </div>
        <div>
          <section className="panel">
            <h2>Publish</h2>
            <fieldset>
              <legend className="unseen">Who can read it</legend>
              {[
                [true, "Draft, only you see it"],
                [false, "On the website"],
              ].map(([value, name]) => (
                <label key={name} className="check">
                  <input
                    type="radio"
                    name="draft"
                    checked={form.draft === value}
                    onChange={() => put("draft")(value)}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </fieldset>
            {field(
              "day",
              "Date",
              "With a later day, the post appears by itself that morning.",
              <input id="day" type="date" required value={form.day} onChange={set("day")} />,
            )}
            {field("author", "Written by")}
          </section>
          <section className="panel">
            <h2>Topics</h2>
            {all.map((name) => (
              <label key={name} className="check">
                <input
                  type="checkbox"
                  checked={form.categories.includes(name)}
                  onChange={(event) =>
                    put("categories")(
                      event.target.checked
                        ? [...form.categories, name]
                        : form.categories.filter((item) => item !== name),
                    )
                  }
                />
                <span>{name}</span>
              </label>
            ))}
            <div className="line">
              <input
                aria-label="New topic"
                placeholder="New topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  addTopic();
                }}
              />
              <button type="button" disabled={!topic.trim()} onClick={addTopic}>
                Add
              </button>
            </div>
          </section>
          <section className="panel">
            <h2>Main picture</h2>
            {field(
              "image",
              "Picture",
              "Shown above the post, in the list, and when someone shares it.",
              <PictureInput id="image" value={form.image} onChange={put("image")} />,
            )}
            {field("imageText", "What it shows")}
          </section>
          <section className="panel">
            {field(
              "excerpt",
              "Short text for the list",
              "Leave it empty to use the start of the post.",
              <textarea id="excerpt" rows={4} value={form.excerpt} onChange={set("excerpt")} />,
            )}
          </section>
          {id && (
            <p>
              <ActionButton
                action={deletePost}
                values={[id]}
                go="/admin/blog"
                className="danger"
                yes="Yes, delete it"
                ask="Delete this post? This can’t be undone. To only hide it, make it a draft."
              >
                Delete this post
              </ActionButton>
            </p>
          )}
        </div>
      </div>
      <SaveBar
        busy={busy}
        dirty={dirty}
        done={done}
        idle={id ? undefined : "Nothing written yet."}
        text={form.draft ? "Save draft" : state === "live" ? "Save changes" : "Publish"}
        view={state === "live" ? `/blog/${post.slug}` : undefined}
      />
    </form>
  );
}

/** Starts the import and shows how far it is. */
export function ImportForm({ start, first }) {
  const router = useRouter();
  const [address, setAddress] = useState(start);
  const [state, setState] = useState(first);
  const [problem, setProblem] = useState("");
  const [busy, begin] = useTransition();
  const wasRunning = useRef(first.running);
  useEffect(() => {
    if (!state.running) {
      if (wasRunning.current) router.refresh();
      wasRunning.current = false;
      return;
    }
    wasRunning.current = true;
    const timer = setTimeout(async () => {
      // A short break in the connection doesn't stop the import: ask again.
      const next = await importState().catch(() => ({ ...state }));
      setState(next);
    }, 1500);
    return () => clearTimeout(timer);
  }, [state, router]);
  return (
    <section className="panel">
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault();
          begin(async () => {
            const reply = await beginImport(address);
            setProblem(reply.ok ? "" : reply.problems.join(" "));
            if (reply.ok) setState(await importState());
          });
        }}
      >
        <div className="field import-field">
          <label htmlFor="wordpress">Address of your WordPress website</label>
          <input id="wordpress" value={address} onChange={(event) => setAddress(event.target.value)} />
        </div>
        <button className="main" disabled={busy || state.running || !address.trim()}>
          {busy || state.running ? "Copying…" : "Copy the posts"}
        </button>
      </form>
      {problem && (
        <p className="problem" role="alert">
          {problem}
        </p>
      )}
      <div role="status">
        {state.running && (
          <>
            <progress value={state.done} max={state.total || 1} aria-label="Posts copied" />
            <p>
              {state.total ? `${state.done} of ${state.total} posts` : "Looking for posts…"}. You can leave
              this screen, it goes on by itself.
            </p>
          </>
        )}
        {!state.running && state.at && !problem && (
          <p>
            <strong>
              Finished. {state.added} {state.added === 1 ? "post" : "posts"} added
              {state.skipped > 0 && `, ${state.skipped} were here already`}.
            </strong>
          </p>
        )}
      </div>
      {!state.running && state.notes?.length > 0 && (
        <details>
          <summary>{state.notes.length} things to check</summary>
          <ul>
            {state.notes.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
