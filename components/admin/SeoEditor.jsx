"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { savePage } from "@/app/admin/actions";
import { Problems, SaveBar, useLeaveWarning } from "@/components/admin/SaveBar";
import { CheckList, Score } from "@/components/admin/Score";
import { checkPageSeo, scoreOf } from "@/lib/seo/checks";

const Count = ({ text, from, to }) => (
  <span className={text.length < from || text.length > to ? "count off" : "count"}>
    {text.length} characters. Aim for {from} to {to}.
  </span>
);

/** Search settings of one page, with previews and checks that change while you type. */
export function SeoEditor({ page, version: startVersion, siteUrl, siteName, siteImage }) {
  const router = useRouter();
  const { own, path } = page;
  const start = {
    title: own.title ?? "",
    description: own.description ?? "",
    keyword: own.keyword ?? "",
    canonical: own.canonical ?? "",
    image: own.image ?? "",
    shareTitle: own.shareTitle ?? "",
    shareDescription: own.shareDescription ?? "",
    schema: own.schema ?? "",
    noindex: page.noindex,
    nofollow: page.nofollow,
    sitemap: page.inSitemap,
    nosnippet: own.nosnippet ?? false,
    noSchema: own.noSchema ?? false,
  };
  const [form, setForm] = useState(start);
  const [saved, setSaved] = useState(start);
  const [version, setVersion] = useState(startVersion);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState("");
  const [busy, begin] = useTransition();
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  useLeaveWarning(dirty);
  const set = (key) => (event) =>
    setForm({ ...form, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value });
  const live = {
    path,
    title: form.title.trim() || page.defaultTitle,
    description: form.description.trim() || page.defaultDescription,
    canonical: form.canonical.trim() || path,
    image: form.image.trim() || siteImage,
    keyword: form.keyword.trim(),
    noindex: form.noindex,
  };
  // "Used on another page" is only known for the saved text.
  const others = {
    ...page.others,
    samePhrase: live.keyword === page.keyword ? page.others.samePhrase : [],
    sameTitle: live.title === page.title ? page.others.sameTitle : [],
    sameDescription: live.description === page.description ? page.others.sameDescription : [],
  };
  const checks = checkPageSeo(live, page.facts, others);
  const shareTitle = form.shareTitle.trim() || live.title;
  const shareDescription = form.shareDescription.trim() || live.description;
  const cut = (text, length) => (text.length > length ? `${text.slice(0, length).trimEnd()}…` : text);
  const host = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const send = (value) =>
    begin(async () => {
      setDone("");
      const reply = await savePage(path, value, version);
      setProblems(reply.problems ?? []);
      if (!reply.ok) return window.scrollTo({ top: 0, behavior: "smooth" });
      setSaved(form);
      setVersion(reply.version);
      setDone("Saved. The page was checked again.");
      router.refresh();
    });
  const save = () => {
    const { noindex, nofollow, sitemap, nosnippet, noSchema, ...texts } = form;
    send({
      ...texts,
      // Only choices that differ from the normal ones are kept.
      ...(noindex !== page.defaultNoindex ? { noindex } : {}),
      ...(nofollow !== page.defaultNofollow ? { nofollow } : {}),
      ...(sitemap ? {} : { sitemap }),
      ...(nosnippet ? { nosnippet } : {}),
      ...(noSchema ? { noSchema } : {}),
    });
  };
  return (
    <form
      className="two"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <div>
        <Problems list={problems} />
        <section className="panel">
          <h2>In Google</h2>
          <div className="google" aria-label="Google preview">
            <p className="site">
              {siteName}
              <span>
                {host}
                {path === "/" ? "" : path.replace(/\//g, " › ")}
              </span>
            </p>
            <p className="title">{cut(live.title, 60)}</p>
            <p>{cut(live.description, 160)}</p>
          </div>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" value={form.title} placeholder={page.defaultTitle} onChange={set("title")} />
            <Count text={live.title} from={30} to={60} />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows={3}
              value={form.description}
              placeholder={page.defaultDescription}
              onChange={set("description")}
            />
            <Count text={live.description} from={70} to={160} />
          </div>
          <div className="field">
            <label htmlFor="keyword">Search phrase</label>
            <p className="hint">What people type to find this page. Used for the checks only, never shown.</p>
            <input id="keyword" value={form.keyword} onChange={set("keyword")} />
          </div>
          <p className="hint">Leave a field empty to use the grey text.</p>
        </section>
        <section className="panel">
          <h2>When someone shares it</h2>
          <div className="share" aria-label="Sharing preview">
            {live.image ? <img src={live.image} alt="" /> : <div className="none">No picture yet</div>}
            <p className="host">{host}</p>
            <p className="title">{cut(shareTitle, 70)}</p>
            <p>{cut(shareDescription, 110)}</p>
          </div>
          <div className="field">
            <label htmlFor="image">Picture address</label>
            <p className="hint">
              1200 by 630 works best. Leave it empty to use the picture of the whole website.
            </p>
            <input
              id="image"
              value={form.image}
              placeholder={siteImage || "/media/…"}
              onChange={set("image")}
            />
          </div>
          <div className="field">
            <label htmlFor="shareTitle">Title</label>
            <input
              id="shareTitle"
              value={form.shareTitle}
              placeholder={live.title}
              onChange={set("shareTitle")}
            />
          </div>
          <div className="field">
            <label htmlFor="shareDescription">Description</label>
            <textarea
              id="shareDescription"
              rows={2}
              value={form.shareDescription}
              placeholder={live.description}
              onChange={set("shareDescription")}
            />
          </div>
        </section>
        <section className="panel">
          <h2>For search engines</h2>
          <label className="check">
            <input type="checkbox" checked={form.noindex} onChange={set("noindex")} />
            <span>Hide this page from search engines</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={form.nofollow} onChange={set("nofollow")} />
            <span>Tell search engines not to follow its links</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={form.sitemap} onChange={set("sitemap")} />
            <span>List it in the sitemap</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={form.nosnippet} onChange={set("nosnippet")} />
            <span>Show no text or preview under its title in search</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={form.noSchema} onChange={set("noSchema")} />
            <span>Leave out the automatic search markup</span>
          </label>
          <div className="field">
            <label htmlFor="canonical">Main address</label>
            <p className="hint">Fill in only when this page is a copy of another one.</p>
            <input id="canonical" value={form.canonical} placeholder={path} onChange={set("canonical")} />
          </div>
          <div className="field">
            <label htmlFor="schema">Extra search markup (JSON-LD)</label>
            <p className="hint">Added to what the website makes by itself. For experts.</p>
            <textarea
              id="schema"
              rows={5}
              className="code"
              spellCheck={false}
              value={form.schema}
              onChange={set("schema")}
            />
          </div>
        </section>
        <SaveBar busy={busy} dirty={dirty} done={done} view={path} />
      </div>
      <aside className="panel stay">
        <h2>
          Score <Score value={scoreOf(checks)} />
        </h2>
        {live.noindex && <p>This page is hidden from search, so only a few checks apply.</p>}
        <CheckList checks={checks} />
        {page.facts?.h1?.length > 0 && (
          <p className="hint">
            Main heading: “{page.facts.h1[0]}”. {page.facts.words} words. To change the text,{" "}
            <a href={page.edit.startsWith("/") ? page.edit : `/admin/content/${page.edit}`}>
              open its content
            </a>
            .
          </p>
        )}
        {!page.facts && <p className="hint">Run the site check to see everything about this page.</p>}
      </aside>
    </form>
  );
}
