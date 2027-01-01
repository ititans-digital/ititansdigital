/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";
import { Logo } from "@/components/service/Pieces";

const mails = [
  {
    kind: "An old quote",
    subject: "Still thinking about the new AC?",
    lines: [
      "Hi Ana,",
      "We sent you a quote in May and wanted to check in. The price still stands until the end of the month.",
      "Any questions? Just reply to this email.",
    ],
    button: "See my quote",
    why: "They were close to saying yes once. One nudge is often all it takes.",
  },
  {
    kind: "A yearly reminder",
    subject: "It’s been a year, Sam",
    lines: [
      "Hi Sam,",
      "We put in your heater last fall. A quick check now can catch small problems before the first cold night.",
      "It takes about an hour.",
    ],
    button: "Pick a time",
    why: "Useful to them, and steady work for you.",
  },
  {
    kind: "A quiet week",
    subject: "We have two open spots this week",
    lines: [
      "Hi Lee,",
      "Two jobs moved, so we have time on Wednesday and Thursday. Anything around the house you’ve been putting off?",
      "First come, first served.",
    ],
    button: "Take a spot",
    why: "It fills an empty day without a discount.",
  },
];

/** A small inbox: choose an email on the left and read it on the right. */
export function Inbox() {
  const [at, setAt] = useState(0);
  const mail = mails[at];
  return (
    <div className="sv-inbox">
      <div role="group" aria-label="Choose an email">
        {mails.map((item, index) => (
          <button key={item.kind} type="button" aria-pressed={index === at} onClick={() => setAt(index)}>
            <small>{item.kind}</small>
            <strong>{item.subject}</strong>
          </button>
        ))}
      </div>
      <div className="read1" aria-live="polite">
        <p className="by1">
          <Logo />
          <span>
            <strong>Your Company</strong>
            <small>{mail.subject}</small>
          </span>
        </p>
        {mail.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <b>{mail.button}</b>
        <p className="why1">
          <strong>Why it works</strong>
          {mail.why}
        </p>
      </div>
    </div>
  );
}
