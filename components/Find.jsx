/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";
import Link from "next/link";

export function Find({ list }) {
  const [text, setText] = useState("");
  const search = text.trim().toLowerCase();
  const words = search.split(/\s+/).map((item) => item.slice(0, 5));
  const matches =
    search.length > 1
      ? list
          .filter(([, , keywords]) => words.every((item) => ` ${keywords}`.includes(` ${item}`)))
          .slice(0, 8)
      : [];
  return (
    <div className="find">
      <label className="field">
        Search
        <input
          type="search"
          placeholder="Dentist, tow truck, dog trainer…"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </label>
      <div aria-live="polite">
        {matches.length > 0 ? (
          <div className="trades">
            {matches.map(([id, name]) => (
              <Link key={id} href={`/${id}`}>
                {name}
              </Link>
            ))}
          </div>
        ) : (
          search.length > 1 && <p>No match. Try a shorter word, or look through the list below.</p>
        )}
      </div>
    </div>
  );
}
