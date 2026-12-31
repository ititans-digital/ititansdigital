/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import { payOrder } from "@/lib/api";

export function PayButton({ order, payKey, children }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Coming back with the browser's Back button shows the page as it was left.
  useEffect(() => {
    const reload = (event) => event.persisted && location.reload();
    addEventListener("pageshow", reload);
    return () => removeEventListener("pageshow", reload);
  }, []);
  return (
    <>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <p style={{ marginTop: 22 }}>
        <button
          className="btn solid wide"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setError("");
            const reply = await payOrder(order, payKey);
            if (reply.ok) return reply.payUrl ? location.assign(reply.payUrl) : location.reload();
            setBusy(false);
            setError(reply.error);
          }}
        >
          {busy ? "One moment…" : children}
        </button>
      </p>
    </>
  );
}
