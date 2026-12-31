"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { restoreBackup } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";
import { ask } from "@/components/admin/ask";

export function RestoreForm() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [problems, setProblems] = useState([]);
  const [done, setDone] = useState(false);
  const [busy, begin] = useTransition();
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (file.size > 4 * 1024 * 1024) return setProblems(["This file is too big to be a website backup."]);
        const question = `Replace the website with “${file.name}”? You can undo this under History.`;
        if (!(await ask(question, "Yes, replace it"))) return;
        begin(async () => {
          const reply = await restoreBackup(await file.text());
          setProblems(reply.problems ?? []);
          setDone(reply.ok);
          router.refresh();
        });
      }}
    >
      <Problems list={problems} />
      <div className="field">
        <label htmlFor="backup">Backup file (ititans-website.json)</label>
        <input
          id="backup"
          type="file"
          accept=".json,application/json"
          onChange={(event) => {
            setFile(event.target.files[0] ?? null);
            setDone(false);
          }}
        />
      </div>
      <button className="main" disabled={busy || !file}>
        {busy ? "Restoring…" : "Restore this backup"}
      </button>
      {done && <p role="status">Restored. The website is up to date.</p>}
    </form>
  );
}
