/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";
import { Icon } from "@/components/Phone";

const places = ["Google Maps", "Apple Maps", "Bing Maps"];
const right = [
  ["Phone", "(555) 010-0142"],
  ["Hours", "Mon to Sat, 8 to 8"],
  ["Address", "120 Maple St"],
];
/** What is still wrong before we start: the place, then the detail. */
const wrong = { "1-1": "Mon to Fri, 9 to 5", "1-2": "Old shop, 8 Oak Ave", "2-0": "(555) 010-0199", "2-1": "Not added" };

/** Three maps with their details, before and after we match them. */
export function MapMatch() {
  const [done, setDone] = useState(false);
  return (
    <div className={`sv-match ${done ? "done" : ""}`}>
      <div className="sv-switch" role="group" aria-label="Before or after">
        <button type="button" aria-pressed={!done} onClick={() => setDone(false)}>
          Before
        </button>
        <button type="button" aria-pressed={done} onClick={() => setDone(true)}>
          After
        </button>
      </div>
      <div className="sv-maps" aria-live="polite">
        {places.map((place, at) => (
          <div key={place}>
            <h3>{place}</h3>
            <dl>
              {right.map(([name, value], row) => {
                const bad = !done && wrong[`${at}-${row}`];
                return (
                  <div key={name} className={bad ? "bad" : ""}>
                    <dt>{name}</dt>
                    <dd>{bad || value}</dd>
                    <i>
                      {bad ? "×" : <Icon n="tick" s={16} />}
                      <span className="sv-hide">{bad ? "Wrong" : "Right"}</span>
                    </i>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
