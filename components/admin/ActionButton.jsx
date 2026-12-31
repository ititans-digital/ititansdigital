"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ask as askFirst } from "@/components/admin/ask";

/** Runs a server action, then shows the result. `ask` is a question to confirm first, `yes` the answer that goes on. */
export function ActionButton({
  action,
  values = [],
  ask,
  yes,
  busyText = "One moment…",
  go,
  className = "quiet",
  children,
  ...props
}) {
  const router = useRouter();
  const [busy, begin] = useTransition();
  const [problem, setProblem] = useState("");
  return (
    <>
      <button
        type="button"
        className={className}
        disabled={busy}
        {...props}
        onClick={async () => {
          if (ask && !(await askFirst(ask, yes, className === "danger"))) return;
          begin(async () => {
            const reply = await action(...values);
            setProblem(reply?.ok === false ? reply.problems.join(" ") : "");
            if (reply?.ok === false) return;
            if (go) router.push(go);
            else router.refresh();
          });
        }}
      >
        {busy ? busyText : children}
      </button>
      {problem && (
        <span className="problem" role="alert">
          {problem}
        </span>
      )}
    </>
  );
}
