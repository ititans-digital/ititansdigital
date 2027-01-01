/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";

const texts = [
  ["Friendly", "Hi, this is Mike from Your Company. Sorry I missed you, I’m on a job. What can I help with?"],
  ["Short", "Your Company here. Missed your call. Text me what you need and I’ll get right back to you."],
  ["After hours", "Thanks for calling Your Company. We open at 8 AM. Is it urgent? Reply YES and we’ll call you now."],
  ["Busy season", "Hi, it’s Your Company. Phones are wild today! Text us your address and the problem, and you’re on the list."],
];

/** Four example texts to choose from, shown as a message. */
export function TextPicker() {
  const [at, setAt] = useState(0);
  return (
    <div className="sv-texts">
      <div role="group" aria-label="Choose a style">
        {texts.map(([name], index) => (
          <button key={name} type="button" aria-pressed={index === at} onClick={() => setAt(index)}>
            {name}
          </button>
        ))}
      </div>
      <p className="sms1" aria-live="polite">
        {texts[at][1]}
      </p>
      <small>Example texts</small>
    </div>
  );
}
